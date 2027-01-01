import sys,json,os; sys.path.insert(0,'..')
import numpy as np,cv2; cv2.setNumThreads(1)
from multiprocessing import Pool
S=1024;X0,Y0=4,4;H,W=22*S,17*S;B=64
def mm(n,t='uint8',mode='r'): return np.memmap(n,t,mode,shape=(H,W))
def globals_():
    cl=mm('../cl.dat'); b=((cl==4)|(cl==5)).astype('uint8')
    n,lb,st,ct=cv2.connectedComponentsWithStats(b,connectivity=4); print('buildings',n)
    a=st[:,4]; w=st[:,2]; h=st[:,3]; r=np.random.default_rng(5).random(n); cx=(ct[:,0]+X0*S)*1400/32768; cy=(ct[:,1]+Y0*S)*1400/32768
    q=np.random.default_rng(8).random(n)
    # 1 tiled house, 2 grey house, then flat roofs: 3 white, 4 tan, 5 grey, 6 dark
    g=np.where(a<420,np.where(r<.45,1,np.where(r<.8,2,3)),np.where(q<.34,3,np.where(q<.6,4,np.where(q<.85,5,6)))).astype('uint8')
    # leftovers of piers, bridge sides and rails are not buildings
    er=cv2.erode(b,np.ones((5,5),'uint8')); core=np.bincount(lb[er>0],minlength=n); wet=cv2.dilate((cl==0).astype('uint8'),np.ones((9,9),'uint8')); wn=np.bincount(lb[(wet>0)&(b>0)],minlength=n)
    g[(a/np.maximum(w*h,1)<.2)&(np.maximum(w,h)>150)]=7   # raised rail tracks
    solid_=core.copy(); wet_=(wn>a*.3); g[(core<14)&(g!=7)]=0; g[wet_&(g>0)]=np.where(a[wet_&(g>0)]>900,5,3); del er,wet
    f=np.zeros(n); t=np.zeros(n)   # a patch of highway is not a building
    for y in range(0,H,S):
        q=cv2.dilate(lb[y:y+S].astype('float32'),np.ones((5,5),'uint8')).astype('int32'); k=(lb[y:y+S]==0)&(q>0); t+=np.bincount(q[k],minlength=n); f+=np.bincount(q[k&(cl[y:y+S]==7)],minlength=n)
    g[(f>t*.25)&(a<2500)]=0   # ships and platforms stand in water
    B6=np.memmap('../b6.dat','uint8','r',shape=(2*H,2*W))
    down=((np.abs(cx-672)<26)&(np.abs(cy-690)<34))|((np.abs(cx-672)<20)&(np.abs(cy-645)<22)); beach=(cx>775)&(cx<796)&(cy>585)&(cy<700)
    ht=np.where(a<420,5,np.where(a<2200,9+8*r,9+4*r)); tall=(a>420)&(a<6500)
    ht=np.where(tall&down,22+34*r*r,ht); ht=np.where(tall&beach,16+22*r,ht); fill=a/np.maximum(w*h,1); ht=np.where(fill<.12,4,ht)
    g[0]=0;ht[0]=0; ht[g==0]=0
    o=np.memmap('bg.dat','uint8','w+',shape=(H,W)); q=np.memmap('bh.dat','uint8','w+',shape=(H,W))
    import pickle; from square import square
    polys=[]
    def add(kind,m,high,x0,y0,fine=None,wet=False):
        cs,hi=cv2.findContours(cv2.resize(m,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST) if fine is None else fine,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
        rings=[]
        for c,hh in zip(cs,hi[0] if hi is not None else []):
            if abs(cv2.contourArea(c))/4<(12 if hh[3]<0 else 60): continue
            c=(c[:,0].astype('float32')+.5)/2
            rr=cv2.approxPolyDP(c,.45,True)[:,0] if kind==7 else cv2.approxPolyDP(c,.5,True)[:,0] if wet else square(c)
            if len(rr)>2: rings.append(np.asarray(rr)+[x0,y0])
        if rings:
            polys.append((kind,rings)); iv=[np.round(v).astype('int32') for v in rings]
            cv2.fillPoly(o,iv,kind); cv2.fillPoly(q,iv,high)
    for i in range(1,n):
        if not g[i]: continue
        x0,y0,w0,h0,_=st[i]; m=np.pad((lb[y0:y0+h0,x0:x0+w0]==i).astype('uint8'),1)
        if g[i]!=7 and a[i]>150:   # cables, kerbs and jetties that touch a building are not part of it
            k=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),'uint8'))
            if k.sum()>.6*m.sum() and not wet_[i]: m=k
        if g[i]==7 and solid_[i]<.12*a[i]:   # a slim tram track keeps its own outline
            add(7,m,7,x0-1,y0-1,cv2.morphologyEx(cv2.resize(m,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST),cv2.MORPH_CLOSE,np.ones((5,5),'uint8'))); continue
        if g[i]==7:            # stations and blocks that touch the viaduct become buildings again
            E=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)); mp=np.pad(m,20)
            core=cv2.morphologyEx(mp,cv2.MORPH_OPEN,E(25)); wide=mp&cv2.dilate(core,E(5))
            thin=((mp==1)&(wide==0)).astype('uint8'); thin=cv2.morphologyEx(mp&cv2.dilate(thin,E(21))&(1-cv2.erode(wide,E(9))),cv2.MORPH_CLOSE,E(9))
            thin=(cv2.GaussianBlur(thin.astype('float32'),(0,0),5.5)>.47).astype('uint8')
            nn,ll,ss,_=cv2.connectedComponentsWithStats(wide,connectivity=4)
            parts=[(5,(ll==j).astype('uint8'),14) for j in range(1,nn) if ss[j,4]>150]
            nn,ll,ss,_=cv2.connectedComponentsWithStats(thin,connectivity=8)
            parts+=[(7,(ll==j).astype('uint8'),7) for j in range(1,nn) if max(ss[j,2],ss[j,3])>40]; off=21
        else:
            # the outline itself comes from the picture with half-metre detail
            big=np.zeros((2*h0+4,2*w0+4),'uint8'); ya,xa=max(0,2*y0-2),max(0,2*x0-2); cut=(B6[ya:2*(y0+h0)+2,xa:2*(x0+w0)+2]==1).astype('uint8'); dy,dx=ya-(2*y0-2),xa-(2*x0-2); big[dy:dy+cut.shape[0],dx:dx+cut.shape[1]]=cut
            big&=cv2.dilate(cv2.resize(m,(2*w0+4,2*h0+4),interpolation=cv2.INTER_NEAREST),np.ones((3,3),'uint8'))
            add(int(g[i]),m,int(ht[i]),x0-1,y0-1,big if big.any() else None,bool(wet_[i])); continue
        for kind,m,high in parts: add(kind,m,high,x0-off,y0-off)
    o.flush(); q.flush(); pickle.dump(polys,open('polys.pkl','wb')); print('footprints',len(polys))
    import gc; del lb,b,o,q; gc.collect()
    wa=(cl==0).astype('uint8'); n,lb,st,_=cv2.connectedComponentsWithStats(wa,connectivity=4); sm=(st[:,4]<700)&(st[:,4]>25); sm[0]=False
    # water seen between two halves of a bridge, or a ditch, is not a swimming pool
    ring=(cv2.dilate(wa,np.ones((9,9),'uint8'))>0)&(wa==0); big=cv2.dilate(lb.astype('float32'),np.ones((9,9),'uint8')).astype('int32'); al=np.bincount(big[ring],minlength=n); rd=np.bincount(big[ring&(cl>=6)&(cl<9)],minlength=n)
    bd=np.bincount(big[ring&((cl==4)|(cl==5))],minlength=n); q4=lb[::4,::4]; far=cv2.dilate((st[:,4]>4000)[q4].astype('uint8')*(q4>0).astype('uint8'),np.ones((7,7),'uint8')); near_sea=np.bincount(q4[far>0],minlength=n)
    sm&=(rd<al*.3)&(np.maximum(st[:,2],st[:,3])<60)&~((bd>al*.1)&(near_sea>0)); del ring,big   # the gap between a ship and its quay is sea
    from airport import make; pickle.dump(make(cl),open('marks.pkl','wb'))
    p=np.memmap('pool.dat','uint8','w+',shape=(H,W))
    for y in range(0,H,S): p[y:y+S]=sm[lb[y:y+S]]
def win(a,x,y,fill=0):
    o=np.full((S+2*B,S+2*B),fill,'uint8'); x=(x-X0)*S-B;y=(y-Y0)*S-B; a0,b0,a1,b1=max(x,0),max(y,0),min(x+S+2*B,W),min(y+S+2*B,H); o[b0-y:b1-y,a0-x:a1-x]=a[b0:b1,a0:a1]; return o
_P=None
def polys():
    global _P
    if _P is None:
        import pickle; _P=pickle.load(open('polys.pkl','rb'))
    return _P
def job(a):
    import trace_ as T
    cv2.setNumThreads(1); x,y=a; f=f'../out/5/{x}-{y}.json'; f6=np.zeros((2*(S+2*B),)*2,'uint8')
    if not os.path.exists(f): return 0
    cl=win(mm('../cl.dat'),x,y); g=win(mm('bg.dat'),x,y); ht=win(mm('bh.dat'),x,y).astype('float32'); po=win(mm('pool.dat'),x,y)
    d=json.load(open(f)); o={k:d[k] for k in d if k in('land','sand','green','gdk','glt','rail','road','run','hwy')}
    hw=cv2.morphologyEx((cl==7).astype('uint8'),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)))&((cl>=6)&(cl<9)).astype('uint8'); hw=cv2.morphologyEx(hw,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    hw=(cv2.GaussianBlur(hw.astype('float32'),(0,0),5)>.45)&(cl>=6)&(cl<9)
    o.pop('hwy',None)
    b6=np.memmap('../b6.dat','uint8','r',shape=(2*H,2*W)); X,Y=2*((x-X0)*S-B),2*((y-Y0)*S-B); a0,b0,a1,b1=max(X,0),max(Y,0),min(X+f6.shape[1],2*W),min(Y+f6.shape[0],2*H); f6[b0-Y:b1-Y,a0-X:a1-X]=b6[b0:b1,a0:a1]
    pier=f6[::2,::2]==2
    T.Q=2; T.SIG['pi']=.7; T.MINA['pi']=30; T.EPS['pi']=.7; p=T.path((f6==2).astype('float32'),'pi',2*B,2*S,curve=False); T.Q=4
    if p: o['pi']=p
    P=lambda m,n,k:o.update({k:p}) if (p:=T.path(m.astype('float32'),n,B,S,curve=False)) else None
    # houses keep their traced corners
    P(hw,'hwy','hwy'); ox,oy=(x-X0)*S,(y-Y0)*S; acc={}
    for c,rings in polys():
        q=rings[0]; 
        if q[:,0].max()<ox-4 or q[:,0].min()>ox+S+4 or q[:,1].max()<oy-4 or q[:,1].min()>oy+S+4: continue
        acc.setdefault('el' if c==7 else f'b{c}',[]).extend(T.ring(np.round((v-[ox,oy])*4).astype(int),False) for v in rings)
    o.update({k:''.join(v) for k,v in acc.items()})
    zn=win(mm('zone.dat'),x,y); P((zn==1)&(cl!=0),'land','ap'); P((zn==2)&(cl==2),'land','if')
    import pickle; rm=[T.ring(np.round((q-[ox,oy])*4).astype(int),False) for q in pickle.load(open('marks.pkl','rb')) if q[:,0].max()>ox and q[:,0].min()<ox+S and q[:,1].max()>oy and q[:,1].min()<oy+S]
    if rm: o['rm']=''.join(rm)
    # sun from the north-west: every roof throws a shadow as long as it is high
    s=np.zeros_like(ht); 
    for t in range(1,46):
        q=ht-t*1.0; 
        if q.max()<=0: break
        s[t:,t:]=np.maximum(s[t:,t:],q[:-t,:-t])
    d2=json.load(open(f)); P(cv2.morphologyEx(((cl==5)&(g>0)&(g<7)).astype('uint8'),cv2.MORPH_OPEN,np.ones((7,7),'uint8')),'bld','roof')
    P((s>0)&~((ht>=s)&(g>0)),'bld','sh')
    urban=cv2.blur(((cl>=2)&(cl!=3)).astype('float32'),(61,61)); P(po*(urban>.55)>0,'bld','po')
    rng=np.random.default_rng(x*1000+y); road=((cl>=6)&(cl<9)).astype('uint8'); dt=cv2.distanceTransform(road,cv2.DIST_L2,5); sm=cv2.GaussianBlur(dt,(0,0),2.2)
    gx=cv2.Sobel(sm,cv2.CV_32F,1,0)/8; gy=cv2.Sobel(sm,cv2.CV_32F,0,1)/8; mag=np.hypot(gx,gy)
    def pick(mask,space,keep):
        ys,xs=np.nonzero(mask); i=rng.permutation(len(xs)); occ=set(); r=[]
        for j in i:
            X,Y=xs[j],ys[j]
            if not(B<=X<S+B and B<=Y<S+B): continue
            c=(X//space,Y//space)
            if c in occ: continue
            occ.add(c)
            if rng.random()<keep: r.append((X,Y))
        return r
    ang=lambda X,Y:int((np.arctan2(gx[Y,X],-gy[Y,X])%(np.pi))*256/np.pi)   # along the road
    cars=pick((cl>=6)&(cl<8)&(zn==0)&(dt>1.6)&(dt<4.4)&(mag>.5)&(cv2.blur((cl==3).astype('float32'),(61,61))<.25),15,.36)  # not on beach paths
    o['ca']=[int(v) for X,Y in cars for v in((X-B)*4,(Y-B)*4,ang(X,Y),rng.integers(0,10))]
    ridge=(dt>=3.4)&(dt<13)&(mag<.17)&(sm>=cv2.dilate(sm,np.ones((3,3)))*.985)
    Sxx,Syy,Sxy=[cv2.GaussianBlur(v,(0,0),3.5) for v in(gx*gx,gy*gy,gx*gy)]; th=.5*np.arctan2(2*Sxy,Sxx-Syy)+np.pi/2; coh=np.hypot(Sxx-Syy,2*Sxy)/(Sxx+Syy+1e-4)
    o['ln']=[int(v) for X,Y in pick((zn==0)&ridge&(coh>.72),8,.95) for v in((X-B)*4,(Y-B)*4,(th[Y,X]%np.pi)*256/np.pi)]
    out=cv2.distanceTransform(1-road,cv2.DIST_L2,5); free=(cv2.dilate(pier.astype('uint8'),np.ones((9,9),'uint8'))==0)&(zn==0)&((cl==2)|(cl==3)|(cl==1))&(cv2.blur((cl>0).astype('float32'),(41,41))>.62)
    tr=pick(free&(out>1.5)&(out<4.5)&(urban>.25),13,.42)+pick(free&(cl==2)&(out>5)&(cv2.distanceTransform((g==0).astype('uint8'),cv2.DIST_L2,5)>2),24,.4)
    beach=cv2.dilate((cl==3).astype('uint8'),np.ones((25,25),'uint8'))
    o['tr']=[int(v) for X,Y in tr for v in((X-B)*4,(Y-B)*4,rng.integers(0,8)+(8 if beach[Y,X] or rng.random()<.3 else 0))]
    os.makedirs('out',exist_ok=True); j=json.dumps(o,separators=(',',':')); open(f'out/{x}-{y}.json','w').write(j); return len(j)
def macro():
    cl=mm('../cl.dat'); lum=mm('../lum.dat'); f=8; h,w=H//f,W//f
    c=cl[::f,::f].copy(); land=(c>0).astype('uint8'); G=lambda a,s:cv2.GaussianBlur(a.astype('float32'),(0,0),s)
    big=cv2.connectedComponentsWithStats(land,connectivity=8); d=cv2.distanceTransform(1-land,cv2.DIST_L2,5)*f
    wl=np.zeros((h,w),'float32')
    ww=np.zeros((h,w),'float32')
    for y in range(0,H,S):
        q=cv2.erode((cl[y:y+S]==0).astype('uint8'),np.ones((9,9),'uint8')); wl[y//f:(y+S)//f]=cv2.resize((lum[y:y+S]*q).astype('float32'),(w,S//f),interpolation=cv2.INTER_AREA); ww[y//f:(y+S)//f]=cv2.resize(q.astype('float32'),(w,S//f),interpolation=cv2.INTER_AREA)
    wm=c==0; wl=np.where(wm,G(wl,13)/np.maximum(G(ww,13),1e-3)-142,0)   # only the sea itself says how deep it is
    r=np.random.default_rng(3); fb=lambda s,k:(lambda a:(a-a.mean())/a.std())(G(r.standard_normal((h,w)),s))
    n1,n2,n3=fb(4,0),fb(18,0),fb(60,0)
    R=np.zeros((h,w,4),'float32')
    def over(col,a):
        a=np.clip(a,0,1)[...,None]; col=np.array(col,'float32'); A=R[...,3:4]; na=a+A*(1-a); R[...,:3]=np.where(na>0,(col*a+R[...,:3]*A*(1-a))/np.maximum(na,1e-4),0); R[...,3:4]=na
    over((6,34,58),wm*np.clip(.18+d/2600,0,.62)); over((58,158,158),wm*np.clip(.62*np.exp(-d/70)+.05*n2*np.exp(-d/200),0,.75)); over((110,190,170),wm*np.clip(.34*np.exp(-d/16),0,1))
    over((46,140,150),wm*np.clip((wl-4)/34,0,.34)); over((3,22,42),wm*np.clip((-wl-3)/30,0,.28)); over((255,255,255),wm*np.clip(n1*.012,0,.05))
    # relief on grass
    g=(c==1); A=np.zeros((h,w),'float32');M=A.copy()
    for y in range(0,H,S):
        q=cl[y:y+S]==1; A[y//f:(y+S)//f]=cv2.resize((lum[y:y+S]*q).astype('float32'),(w,S//f),interpolation=cv2.INTER_AREA); M[y//f:(y+S)//f]=cv2.resize(q.astype('float32'),(w,S//f),interpolation=cv2.INTER_AREA)
    fine=G(A,1.2)/np.maximum(G(M,1.2),1e-2); broad=G(A,45)/np.maximum(G(M,45),1e-2); rel=np.where(G(M,1.2)>.08,fine-broad,0)*np.clip(G(M,2)*1.6,0,1)
    over((14,20,10),np.clip(-rel*.026,0,.62)); over((236,226,170),np.clip(rel*.013,0,.24))
    gg=G(g,1.5)*(~wm); over((120,104,58),gg*np.clip(n2*.09+n3*.07,0,.24)); over((30,48,22),gg*np.clip(-n2*.09-n3*.08,0,.26))
    u=G(c==2,2)*(~wm); over((60,56,50),u*np.clip(n1*.05+n2*.05,0,.16)); over((225,215,195),u*np.clip(-n1*.04-n2*.05,0,.14))
    from PIL import Image; o=np.dstack([R[...,:3],R[...,3]*255]).clip(0,255).astype('uint8'); Image.fromarray(o,'RGBA').save('macro.webp',quality=86,method=6); print('macro',os.path.getsize('macro.webp')//1024)
if __name__=='__main__':
    if 'g' in sys.argv: globals_()
    if 'm' in sys.argv: macro()
    if 't' in sys.argv:
        A=[(x,y) for y in range(Y0,Y0+22) for x in range(X0,X0+17)]
        if 'one' in sys.argv: A=[(13,16),(14,16),(13,17),(14,17),(12,16),(12,17)]
        with Pool(2) as p: r=p.map(job,A,chunksize=2)
        print(len([v for v in r if v]),sum(r)/1e6,max(r))
    if 's' in sys.argv:   # tree sprites, 4 px per metre
        from tex import crowns

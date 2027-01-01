"""Shapes from the sharpest source level: 2 px per metre. Writes out/5, cl.dat (1 m) and b6.dat (0.5 m; 1 building, 2 pier)."""
import os,sys,json,numpy as np,cv2
from multiprocessing import Pool
import trace_ as T
from fine_tiles import grab6
S=1024;X0,X1,Y0,Y1=4,21,4,26;H,W=(Y1-Y0)*S,(X1-X0)*S;B=32
ell=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n)); K=lambda n:np.ones((n,n),'uint8')
op=lambda m,k:cv2.morphologyEx(m.astype('uint8'),cv2.MORPH_OPEN,k)>0
cz=lambda m,k:cv2.morphologyEx(m.astype('uint8'),cv2.MORPH_CLOSE,k)>0
def comps(m,conn=8): return cv2.connectedComponentsWithStats(m.astype('uint8'),connectivity=conn)
def old(x,y):
    o=np.zeros((S+2*B,S+2*B),'uint8'); a=np.memmap('cl_old.dat','uint8','r',shape=(H,W)); x-=X0*S+B;y-=Y0*S+B
    a0,b0,a1,b1=max(x,0),max(y,0),min(x+S+2*B,W),min(y+S+2*B,H); o[b0-y:b1-y,a0-x:a1-x]=a[b0:b1,a0:a1]
    return cv2.resize(o,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST)
def classes(x,y):
    im=grab6(x-B,y-B,S+2*B,S+2*B); c=T.dists(cv2.bilateralFilter(im,5,18,3))[0].argmin(0).astype('uint8'); was=old(x,y)
    run=cv2.dilate(op(c==8,K(25)).astype('uint8'),K(9))>0; c[(c==8)&~run]=6
    # narrow things standing in water: jetties, walkways, broken bridges
    nw=c!=0; wide=cv2.dilate(op(nw,ell(15)).astype('uint8'),K(5))>0; n,lb,st,_=comps(nw&~wide); L=np.maximum(st[:,2],st[:,3])
    ok=(st[:,4]>40)&(L>12); ok[0]=False; pier=ok[lb]
    # a strip of roof colour along the shore is only the blurred edge of the picture
    b=(c==4)|(c==5); solid=cv2.dilate(op(b,K(5)).astype('uint8'),K(3))>0
    # thin lavender lines over open country are railway tracks, unless they only edge a road
    wild=cv2.blur(((c==1)|(c==3)|(c==0)).astype('float32'),(41,41))>.5; n,lb,st,_=comps(cz(b&~solid&~pier&wild,K(3))); L=np.maximum(st[:,2],st[:,3]); rb=cv2.dilate(((c==6)|(c==7)|(c==8)).astype('uint8'),K(7))>0; sh=cv2.dilate((c==0).astype('uint8'),K(7))>0
    e=np.bincount(lb[rb|sh],minlength=n); tk=(L>50)&(e<st[:,4]*.3); tk[0]=False; tk=tk[lb]
    good=np.ones(c.shape,bool); good&=~(b&~solid&~pier)
    for k in(1,2,3,7): good&=~((c==k)&~op(c==k,K(3))&~pier)
    good&=~((c==0)&~op(c==0,K(3)))
    c=T.nearest(c,good)
    for k in range(9):
        n,lb,st,_=comps(c==k); sm=st[:,4]<(60 if k in(4,5) else 100); sm[0]=False
        if sm.any(): c=T.nearest(c,~(sm[lb]&~pier))
    # white signs on roofs (helipads) belong to the roof
    b=(c==4)|(c==5); n,lb,st,_=comps(~b,4); hole=(st[:,4]<1600); hole[0]=False; h=hole[lb]&(c>=6); c[h]=5
    # dirt tracks and railways come from the earlier careful trace where the sharp picture shows nothing else
    b=(c==4)|(c==5); rd=(c>=6)&(c<9); near=cv2.dilate((rd|b).astype('uint8'),ell(17))>0
    n,lb,st,_=comps((was>=6)&(was<9)); hit=np.bincount(lb[near],minlength=n); lost=(hit<st[:,4]*.5)&(st[:,4]>160); lost[0]=False
    c[lost[lb]&((c==1)|(c==3)|(c==2))]=6
    rl=was==9; track=b&(cv2.dilate(rl.astype('uint8'),ell(13))>0)&~op(b,ell(35)); track|=rl&((c==1)|(c==2)|(c==3)|(c==0)); track&=~pier|rl; track&=cv2.blur(((c==1)|(c==3)|(c==0)).astype('float32'),(61,61))>.3; track|=cv2.dilate(tk.astype('uint8'),K(3))>0
    pier&=~rl; c[track]=9; roofs=((c==4)|(c==5))&~pier; deck=pier&((c==4)|(c==5)|(c==2)|(c==6)); c[deck]=2
    return c,roofs,deck
SIG=dict(bld=.7,roof=.8,road=1.3,hwy=1.6,run=1.3,rail=1.2,land=1.0,sand=1.2,green=1.2)
MINA=dict(bld=40,roof=60,road=60,green=120,land=30,sand=120,hwy=200,run=800,rail=80)
EPS=dict(bld=.75,roof=.9,road=.62,hwy=.7,land=.7,sand=.8,green=.8,run=.6,rail=.7)
def job(a):
    cv2.setNumThreads(1); tx,ty=a; c,roofs,deck=classes(tx*S,ty*S); q=slice(2*B,-2*B)
    X,Y=(tx-X0)*S,(ty-Y0)*S; cl=np.memmap('cl.dat','uint8','r+',shape=(H,W)); cl[Y:Y+S,X:X+S]=c[q,q][::2,::2]; cl.flush()
    m=np.memmap('b6.dat','uint8','r+',shape=(2*H,2*W)); m[2*Y:2*Y+2*S,2*X:2*X+2*S]=(roofs+2*deck)[q,q]; m.flush()
    g=T.nearest(c,c<4); hw=cz(c==7,ell(13))&(c>=6)&(c<9); hw=op(hw,ell(7))
    F=dict(land=g!=0,sand=g==3,green=g==1,bld=roofs,roof=c==5,rail=c==9,road=(c>=6)&(c<9),run=c==8,hwy=hw)
    T.SIG.update(SIG);T.MINA.update(MINA);T.EPS.update(EPS);T.Q=2; f=f'old5/{tx}-{ty}.json'; o=json.load(open(f)) if os.path.exists(f) else {}
    t={k:o[k] for k in('deep','shal','gdk','glt') if k in o}
    for k,v in F.items():
        p=T.path(v,k,2*B,2*S,curve=k not in('bld','roof'))
        if p: t[k]=p
    t={k:t[k] for k in T.ORDER if k in t}
    s=json.dumps(t,separators=(',',':'))
    if t: open(f'out/5/{tx}-{ty}.json','w').write(s)
    return len(s) if t else 0
if __name__=='__main__':
    os.makedirs('out/5',exist_ok=True)
    if 'one' in sys.argv: A=[(14,14),(7,14),(17,16),(12,23),(18,14)]
    else: A=[(x,y) for y in range(Y0,Y1) for x in range(X0,X1)]
    if not os.path.exists('b6.dat'): np.memmap('b6.dat','uint8','w+',shape=(2*H,2*W)).flush()
    import time; t0=time.time()
    with Pool(2) as p: r=p.map(job,A,chunksize=1)
    print(len([v for v in r if v]),sum(r)/1e6,max(r),round(time.time()-t0))

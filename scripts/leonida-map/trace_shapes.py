import sys,json,os
import numpy as np,cv2,contourpy
from mos import mos
P=[('water',(47,143,175)),('water',(40,131,160)),('water',(60,153,184)),('water',(80,169,194)),('water',(111,176,195)),('water',(75,160,187)),
('green',(106,149,130)),('green',(96,141,113)),('green',(111,154,135)),('green',(87,131,106)),('green',(124,163,149)),('green',(74,114,88)),('green',(120,145,107)),('green',(80,136,111)),('green',(140,175,162)),('green',(145,155,115)),
('urban',(157,164,172)),('urban',(161,165,174)),('urban',(150,155,160)),('urban',(140,145,152)),('urban',(166,166,172)),
('sand',(192,184,149)),('sand',(200,190,152)),('sand',(180,172,138)),
('bld',(150,166,188)),('bld',(152,163,190)),('bld',(136,152,180)),('roof',(173,186,203)),('roof',(180,195,212)),
('road',(209,209,219)),('road',(211,211,221)),('road',(195,192,201)),('road',(187,186,194)),
('hwy',(223,217,190)),('hwy',(218,212,184)),('hwy',(226,222,200)),('hwy',(215,205,170)),('runway',(215,220,216))]
C=['water','green','urban','sand','bld','roof','road','hwy','runway']
L=cv2.cvtColor(np.array([[p[1] for p in P]],'uint8'),cv2.COLOR_RGB2LAB)[0].astype('float32'); PC=np.array([C.index(p[0]) for p in P],'uint8')
W=np.array([.55,1.6,1.6],'float32')
def dists(im):
    lab=cv2.cvtColor(im,cv2.COLOR_RGB2LAB).astype('float32')
    D=np.full((len(C),)+lab.shape[:2],1e9,'float32')
    for i,p in enumerate(L): D[PC[i]]=np.minimum(D[PC[i]],(((lab-p)*W)**2).sum(2))
    return np.sqrt(D),lab[...,0]
def nearest(cl,valid):
    if valid.all() or not valid.any(): return cl
    _,lb=cv2.distanceTransformWithLabels((~valid).astype('uint8'),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    t=np.zeros(lb.max()+1,'uint8'); t[lb[valid]]=cl[valid]; return t[lb]
K3=np.ones((3,3),'uint8'); E9=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))
def classes(im):
    D,lum=dists(im); D2=dists(cv2.medianBlur(im,3))[0]; cl=D2.argmin(0).astype('uint8')
    # only wide strips are runways; the same colour in a thin line is a road next to sand or grass
    wide=cv2.dilate(cv2.morphologyEx((cl==8).astype('uint8'),cv2.MORPH_OPEN,np.ones((13,13),'uint8')),np.ones((5,5),'uint8')); cl[(cl==8)&(wide==0)]=6
    # thin light lines over grass and sand, found as ridges so hill shading does not count
    gn=cv2.blur(((cl==1)|(cl==3)).astype('float32'),(21,21)); lab=cv2.cvtColor(im,cv2.COLOR_RGB2LAB).astype('float32')
    def ridge(sg):
        g=cv2.GaussianBlur(lum,(0,0),sg); xx=cv2.Sobel(g,cv2.CV_32F,2,0)/4; yy=cv2.Sobel(g,cv2.CV_32F,0,2)/4; xy=cv2.Sobel(g,cv2.CV_32F,1,1)/4
        return ((np.sqrt(((xx-yy)/2)**2+xy*xy)-(xx+yy)/2)*sg*sg).clip(0)
    r=np.maximum(ridge(1.1),ridge(1.8)); top=cv2.dilate(r,np.ones((5,5),'uint8')); line=(gn>.42)&(r>np.maximum(2.6,.34*top))&(cl!=0)&(cl!=3)
    c,lb,st,_=cv2.connectedComponentsWithStats((line|(cl==6)|(cl==7)).astype('uint8'),connectivity=8)
    strong=np.bincount(lb[(r>6)],minlength=c)>8; good=(np.maximum(st[:,2],st[:,3])>26)&strong; good[0]=False; line&=good[lb]
    # railways are blue-grey where roads are nearly white: judge by the brightest thread of the line
    pk=(r>=.93*cv2.dilate(r,np.ones((3,3),'uint8')))&(r>4)&(line|(cl==4)|(cl==5)|(cl==6)); w=pk.astype('float32'); W_=cv2.blur(w,(15,15))+1e-6
    bw=cv2.blur(w*lab[...,2],(15,15))/W_; lw=cv2.blur(w*lab[...,0],(15,15))/W_; aw=cv2.blur(w*lab[...,1],(15,15))/W_
    rail=(line|((cl==4)|(cl==5)|(cl==6))&(r>3)&(gn>.42))&(bw<125)&(lw<202)&(lw>140)&(aw<128.3)&(W_>.02)
    # in town the tracks have the colour of roofs but are never wider than a few metres
    bm=((cl==4)|(cl==5)).astype('uint8'); narrow=(bm>0)&(cv2.morphologyEx(bm,cv2.MORPH_OPEN,np.ones((13,13),'uint8'))==0)&(r>2.2)
    c,lb,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(narrow.astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5),'uint8')),connectivity=8); L_=np.maximum(st[:,2],st[:,3]); long=(L_>120)&(st[:,4]<L_*32); long[0]=False; rail|=narrow&long[lb]
    rail=cv2.morphologyEx(rail.astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5),'uint8'))>0; c,lb,st,_=cv2.connectedComponentsWithStats(cv2.dilate(rail.astype('uint8'),np.ones((9,9),'uint8')),connectivity=8); big=np.maximum(st[:,2],st[:,3])>110; big[0]=False; rail&=big[lb]
    # a track always has one long unbroken piece; rows of houses and parking islands do not
    c2,l2,s2,_=cv2.connectedComponentsWithStats(rail.astype('uint8'),connectivity=8); own=np.maximum(s2[:,2],s2[:,3]); seed=(own>100)&(s2[:,4]<own*28); seed[0]=False
    grp=np.zeros(c,bool); grp[np.unique(lb[seed[l2]])]=True; grp[0]=False; rail&=grp[lb]&(own>22)[l2]
    cl[line]=6; cl[rail&(cl!=0)&(cl!=7)]=9
    ok=np.ones(cl.shape,bool)
    for n in('urban','bld','roof','sand','hwy','runway','green'):
        m=(cl==C.index(n)); k=np.ones((5,5),'uint8') if n in('sand','runway') else K3
        ok&=~(m&(cv2.morphologyEx(m.astype('uint8'),cv2.MORPH_OPEN,k)==0))
    cl=nearest(cl,ok)
    for n in range(len(C)):
        m=(cl==n).astype('uint8'); c,lb,st,_=cv2.connectedComponentsWithStats(m,connectivity=8)
        small=st[:,4]<(18 if C[n] in('bld','roof') else 40); small[0]=False
        if small.any(): cl=nearest(cl,~small[lb])
    return cl,D,lum
def layers(cl,lum):
    ground=nearest(cl,cl<4); out={}
    def nb(mask,s):
        a=cv2.GaussianBlur(lum*mask,(0,0),s); b=cv2.GaussianBlur(mask.astype('float32'),(0,0),s); return a/np.maximum(b,1e-3)
    wm=ground==0; wl=nb(cl==0,2.0); gm=ground==1; gl=nb(cl==1,3.0)
    out.update(deep=wm&(wl<138.5),shal=wm&(wl>148),land=~wm,sand=ground==3,green=gm,gdk=gm&(gl<137),glt=gm&(gl>151.5),
      bld=(cl==4)|(cl==5),roof=cl==5,road=(cl>=6)&(cl<9),rail=cl==9,run=cl==8,hwy=(cv2.morphologyEx((cl==7).astype('uint8'),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11)))>0)&(cl>=6)&(cl<9))
    return out
SETS=dict(land=[1,2,3,4,5,6,7,8],sand=[3],green=[1],bld=[4,5],roof=[5],road=[6,7,8],run=[8],hwy=[7])
def soft(name,mask,D):
    """Edge position from the picture's own anti-aliasing; the cleaned mask decides which side is which."""
    f=mask.astype('float32')
    if name not in SETS: return f
    A=SETS[name]; B=[i for i in range(len(C)) if i not in A]
    a,b=D[A].min(0),D[B].min(0); s=.5+.5*(b-a)/(a+b+1e-3); s=np.clip(.5+(s-.5)*2.2,0,1)
    return np.where((s>.5)==mask,s,np.where(mask,.75,.25)).astype('float32')
SIG=dict(bld=.6,roof=.6,road=1.0,hwy=1.1,run=.9,deep=2.5,shal=1.6,gdk=2.5,glt=2.5)
MINA=dict(bld=12,roof=16,road=12,deep=300,shal=80,gdk=250,glt=250,green=40,land=14,sand=50,hwy=40,run=150)
EPS=dict(bld=.55,roof=.6,deep=.9,gdk=.9,glt=.9,road=.38,hwy=.38)
Q=4
def ring(q,curve):
    if not curve:
        d=np.diff(q,axis=0); d=d[(d!=0).any(1)]
        return (f'M{q[0][0]} {q[0][1]}l'+' '.join(f'{x} {y}' for x,y in d)+'z').replace(' -','-') if len(d)>1 else ''
    n=len(q); mid=np.round((q+np.roll(q,-1,0))/2).astype(int)
    v0=q-np.roll(q,1,0); v1=np.roll(q,-1,0)-q
    ang=np.abs(np.degrees(np.arctan2(v0[:,0]*v1[:,1]-v0[:,1]*v1[:,0],(v0*v1).sum(1))))
    p=mid[-1]; o=[f'M{p[0]} {p[1]}']; last='M'
    for k in range(n):
        a=q[k]-p; b=mid[k]-p
        if ang[k]<50: c='q'; t=f'{a[0]} {a[1]} {b[0]} {b[1]}'
        else: c='l'; e=mid[k]-q[k]; t=f'{a[0]} {a[1]} {e[0]} {e[1]}'
        o.append((c if c!=last else ' ')+t); last=c; p=mid[k]
    return (''.join(o)+'z').replace(' -','-')
def path(f,name,buf,size,level=.5,curve=False):
    if name in SIG or True: f=cv2.GaussianBlur(f.astype('float32'),(0,0),SIG.get(name,.8))
    if f.max()<level: return ''
    g=contourpy.contour_generator(z=np.pad(f,1),line_type='Separate'); keep=6; s=[]
    for ln in g.lines(level):
        ln=np.clip(ln-.5-buf,-keep,size+keep)
        if len(ln)<4 or ln[:,0].max()<=0 or ln[:,1].max()<=0 or ln[:,0].min()>=size or ln[:,1].min()>=size: continue
        a=ln.astype('float32')
        if abs(cv2.contourArea(a))<MINA.get(name,20): continue
        a=cv2.approxPolyDP(a,EPS.get(name,.35),True)[:,0]
        if len(a)>2: s.append(ring(np.round(a*Q).astype(int),curve and name not in('bld','roof')))
    return ''.join(s)
def grab(z,tx,ty,n=4,buf=32):
    size=256*n; im=np.asarray(mos(z,tx*n-1,ty*n-1,n+2,n+2)); o=256-buf
    return np.ascontiguousarray(im[o:o+size+2*buf,o:o+size+2*buf])
def tile(z,tx,ty,n=4,buf=32):
    cl,D,lum=classes(grab(z,tx,ty,n,buf))
    return {k:p for k,m in layers(cl,lum).items() if (p:=path(soft(k,m,D),k,buf,256*n,curve=True))},cl[buf:-buf,buf:-buf],lum[buf:-buf,buf:-buf].astype('uint8')
ORDER=['deep','shal','land','sand','green','gdk','glt','bld','roof','rail','road','run','hwy']
DAY=dict(rail='#b5afc4',bg='#8ccbdf',deep='#7dc0d7',shal='#a3d8e8',land='#e6e3ec',sand='#f3dfae',green='#c9e2bb',gdk='#b5d5a7',glt='#d6e9ca',bld='#cbc6d9',roof='#d8d4e3',road='#ffffff',run='#d3d8e4',hwy='#ffb84d')
NIGHT=dict(rail='#4a5272',bg='#101d33',deep='#0c1729',shal='#152641',land='#252b40',sand='#4a4439',green='#1f3b38',gdk='#1a3331',glt='#254440',bld='#363d58',roof='#404866',road='#5b6485',run='#3a4260',hwy='#d98a2b')
def svg(t,size,scale,view=None,pal=DAY):
    v=view or (0,0,size,size); 
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{int(v[2]*scale)}" height="{int(v[3]*scale)}" viewBox="{v[0]*Q} {v[1]*Q} {v[2]*Q} {v[3]*Q}"><rect x="-99999" y="-99999" width="999999" height="999999" fill="{pal["bg"]}"/>'+''.join(f'<path fill-rule="evenodd" fill="{pal[k]}" d="{t[k]}"/>' for k in ORDER if k in t)+'</svg>'
if __name__=='__main__':
    import time,gzip
    for nm,z,cx,cy in[('a',5,770,640),('b',4,650,680),('c',5,500,430),('d',3,700,650),('e',5,612,742),('f',2,560,650)]:
        n=4*2**z/4; t0=time.time(); t=tile(z,int(cx/1400*n),int(cy/1400*n))[0]; js=json.dumps(t)
        print(nm,round(time.time()-t0,2),len(js),len(gzip.compress(js.encode())),{k:len(v) for k,v in t.items()})
        open(f't_{nm}.svg','w').write(svg(t,1024,1)); 
        if nm=='a': open('t_a8.svg','w').write(svg(t,1024,8,(520,130,128,128)))
        n4=int(cx/1400*n)*4,int(cy/1400*n)*4; mos(z,*n4,4,4).save(f's_{nm}.png')

import numpy as np,cv2; from PIL import Image
N=1024; rng=np.random.default_rng(7)   # 4 px per metre, 256 m square, seamless
def fbm(beta,lo=1,hi=N,seed=0,ax=1.0):
    r=np.random.default_rng(seed); f=np.fft.fft2(r.standard_normal((N,N))); k=np.fft.fftfreq(N)*N
    kx,ky=np.meshgrid(k*ax,k); q=np.hypot(kx,ky); q[0,0]=1
    a=np.fft.ifft2(f*q**(-beta/2)*((q>=lo)&(q<=hi))).real; a-=a.mean(); return (a/a.std()).astype('float32')
def rgb(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in(0,2,4)],'float32')
def base(h): return np.tile(rgb(h),(N,N,1))
def add(im,n,amp): return im+(n*1.0)[...,None]*np.array(amp,'float32')
def crowns(count,rmin,rmax,seed,mask=None):
    """Height, id of tree crowns, wrapped at the edges."""
    r=np.random.default_rng(seed); H=np.zeros((N,N),'float32'); I=np.zeros((N,N),'int32'); 
    leaf=fbm(1.0,20,300,seed+1); lob=fbm(2.0,10,60,seed+2)
    for i in range(1,count+1):
        x,y=r.integers(0,N,2); 
        if mask is not None and not mask[y,x]: continue
        R=rmin+(rmax-rmin)*r.random()**1.6; m=int(R*1.35)+2; yy,xx=np.mgrid[-m:m+1,-m:m+1]
        Y,X=(yy+y)%N,(xx+x)%N; d=np.hypot(xx,yy)/R*(1+.13*lob[Y,X])
        h=np.where(d<1,R*(.55+.6*np.sqrt(np.clip(1-d*d,0,1)))*(1+.10*leaf[Y,X]),0)
        w=h>H[Y,X]; H[Y,X]=np.where(w,h,H[Y,X]); I[Y,X]=np.where(w,i,I[Y,X])
    return H,I
S=np.array([-.62,-.62,.62]);S/=np.linalg.norm(S)
def light(H,k=1.0):
    gx=(np.roll(H,-1,1)-np.roll(H,1,1))/2*k; gy=(np.roll(H,-1,0)-np.roll(H,1,0))/2*k
    n=np.sqrt(gx*gx+gy*gy+1); return np.clip((-gx*S[0]-gy*S[1]+S[2])/n,0,1)
def shadow(H,reach=26,slope=.95):
    s=np.zeros((N,N),'float32')
    for t in range(1,reach): s=np.maximum(s,np.roll(np.roll(H,t,0),t,1)-t*slope*1.0)
    return cv2.GaussianBlur((s>H+.6).astype('float32'),(0,0),.8)
def trees(im,count,rmin,rmax,seed,cols,mask=None,gshadow=.55):
    H,I=crowns(count,rmin,rmax,seed,mask); L=light(H,.8); sh=shadow(H); r=np.random.default_rng(seed+9)
    pal=np.array([rgb(c) for c in cols]); c=pal[r.integers(0,len(cols),count+1)]*(1+.16*r.standard_normal((count+1,1)))
    t=c[I]*(.42+.95*L)[...,None]; t+= fbm(.6,60,512,seed+5)[...,None]*np.array([5,6,3.5]); 
    g=im*(1-gshadow*sh)[...,None]; t*= (1-.35*sh)[...,None]
    a=cv2.GaussianBlur((H>0).astype('float32'),(0,0),.6)[...,None]; return g*(1-a)+t*a
def save(n,im,q=74): 
    Image.fromarray(np.clip(im,0,255).astype('uint8')).save(n+'.webp',quality=q,method=6)
G=['#3c4a28','#46552e','#35432a','#525d33','#5b6236','#2f3e26']
grit=fbm(.2,100,512,31); mid=fbm(1.6,4,90,32); low=fbm(2.4,1,16,33)
# forest
im=add(add(base('#3a4227'),mid,(7,7,4)),grit,(6,6,4)); save('forest',trees(im,3000,9,22,41,G)*1.16,70)
# scrub: grass with scattered trees
g=add(add(add(base('#666a43'),mid,(8,7,5)),low,(9,6,6)),grit,(8,8,6)); g=add(g,np.clip(fbm(1.2,20,200,35)-1.1,0,2),(20,15,10))
clump=fbm(2.2,2,20,36)>.15
save('scrub',trees(g,900,6,17,42,G,clump),72)
# open grass
f=add(add(add(base('#7f7f52'),mid,(9,8,6)),low,(9,8,5)),fbm(.8,60,512,37),(8,8,6)); save('field',trees(f,90,6,15,43,G),70)
# sand
rip=fbm(1.2,30,140,38,ax=.35); s=add(add(add(base('#dccba4'),mid,(5,5,5)),rip,(5,5,5)),grit,(6,6,6)); save('sand',s,66)
# town ground: paving, lawns, yard trees
pave=add(add(base('#9c978c'),mid,(9,9,9)),grit,(7,7,7)); joints=((np.arange(N)%64<2)[None,:]|(np.arange(N)%64<2)[:,None]).astype('float32'); pave=add(pave,joints,(-10,-10,-10))
lawn=add(add(base('#66703f'),mid,(8,8,5)),grit,(7,7,5)); lm=cv2.GaussianBlur((fbm(2.0,4,28,51)>.42).astype('float32'),(0,0),1.0)[...,None]
t=pave*(1-lm)+lawn*lm; save('town',trees(t,420,6,15,44,G,lm[...,0]>.4),72)
# asphalt
a=add(add(base('#5f6063'),mid,(5,5,5)),grit,(6,6,6)); a=add(a,(np.abs(fbm(1.8,6,60,53))<.018).astype('float32'),(-14,-14,-14)); save('road',a,62)
# flat roof with plant, vents and seams
r=add(add(add(base('#c9c6be'),mid,(6,6,6)),low,(5,5,5)),grit,(4,4,4)); R=np.random.default_rng(61); sh=np.zeros((N,N),'float32')
seam=((np.arange(N)%128<1)[None,:]).astype('float32')*np.ones((N,1)); r=add(r,seam,(-16,-16,-16))
for i in range(230):
    x,y=R.integers(0,N-40,2); w,h=[(10,8),(14,10),(22,9),(6,6),(5,5)][R.integers(0,5)]; 
    if R.random()<.5:w,h=h,w
    r[y+3:y+h+5,x+3:x+w+5]*=.55; c=[215,222,196,170,235][R.integers(0,5)]; r[y:y+h,x:x+w]=c; r[y:y+1,x:x+w]=250; r[y+2:y+h-2,x+2:x+w-2]*=.93
save('roof',r,72)
# tiled house roof
yy,xx=np.mgrid[0:N,0:N]; b=((xx%6)/6.0); q=add(base('#a8694a'),(b-.5).astype('float32'),(34,26,20)); q=add(add(q,(yy%10<1).astype('float32'),(-24,-18,-14)),mid,(10,8,6)); q=add(q,grit,(7,6,5)); save('tile',q,62)
# sea surface
w1=fbm(1.6,14,120,71,ax=.55); w2=fbm(1.1,60,512,72,ax=.7); w=add(add(base('#1f5a70'),w1,(3,5,6)),w2,(3,4,5)); gl=np.clip(w1*.6+w2-2.3,0,2); save('sea',add(w,gl,(60,64,62)),66)
import os; print({f:os.path.getsize(f)//1024 for f in os.listdir('.') if f.endswith('webp')})
S_=Image.new('RGB',(2070,1034))
for i,n in enumerate(['forest','scrub','field','sand','town','road','roof','sea']): S_.paste(Image.open(n+'.webp').crop((0,0,512,512)),(i%4*518,i//4*518))
S_.save('tex.jpg',quality=88)

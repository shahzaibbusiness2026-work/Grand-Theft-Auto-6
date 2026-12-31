import numpy as np,cv2; from PIL import Image
r=np.random.default_rng(12); C=96; K=6   # 6 px per metre, 16 m cells
L=np.array([-.62,-.62,.62]);L/=np.linalg.norm(L); yy,xx=np.mgrid[0:C,0:C].astype('float32'); out=np.zeros((2*C,8*C,4),'float32')
G=[(60,74,40),(74,88,48),(52,66,40),(88,94,54),(64,82,44),(48,60,36),(80,90,46),(58,76,46)]
def nz(s): a=cv2.GaussianBlur(r.standard_normal((C,C)).astype('float32'),(0,0),s); return a/a.std()
for i in range(8):
    R=(2.6+i*.32)*K; c=40; d=np.hypot(xx-c,yy-c)/R*(1+.12*nz(4)); H=np.where(d<1,R*np.sqrt(np.clip(1-d*d,0,1))*(1+.12*nz(1.4)),0)
    # palm: fronds as ridges
    a2=np.arctan2(yy-c,xx-c); d0=np.hypot(xx-c,yy-c); n=11+i%3; ph=r.random()*6; Rp=(2.3+.12*i)*K; fr=np.abs(((a2+ph+.25*np.sin(d0/7))*n/(2*np.pi))%1-.5)*2; w=np.clip(1-d0/Rp,0,1)
    Hp=np.where((fr>.34+.42*(d0/Rp))&(d0<Rp),8+5*w+fr*4,0)*1.0; Hp=cv2.GaussianBlur(Hp.astype('float32'),(0,0),.5)
    for row,h,lift,base in((0,H,0,G[i]),(1,Hp,20,(96,112,58) if i%2 else (82,98,50))):
        gy,gx=np.gradient(h); q=np.sqrt(gx*gx+gy*gy+1); s=np.clip((-gx*L[0]-gy*L[1]+L[2])/q,0,1); m=cv2.GaussianBlur((h>1).astype('float32'),(0,0),.6)
        col=np.array(base)*(.45+.95*s)[...,None]*(1+.06*nz(.8))[...,None]
        sh=np.zeros((C,C),'float32'); 
        for t in(range(1,18) if row==0 else [lift]): sh=np.maximum(sh,np.roll(np.roll((h>t*.95 if row==0 else h>1).astype('float32'),t,0),t,1))
        sh=cv2.GaussianBlur(sh,(0,0),.9)*.5; A=m+sh*(1-m); rgb=np.where(A[...,None]>0,(col*m[...,None]+np.array([14,18,14])*(sh*(1-m))[...,None])/np.maximum(A,1e-3)[...,None],0)
        out[row*C:row*C+C,i*C:i*C+C,:3]=rgb; out[row*C:row*C+C,i*C:i*C+C,3]=A*255
Image.fromarray(out.clip(0,255).astype('uint8'),'RGBA').save('trees.webp',quality=82,method=6)

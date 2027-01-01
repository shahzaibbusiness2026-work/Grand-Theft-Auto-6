# soft hill shading (grass and rock only), one small grey picture
import numpy as np,cv2; from PIL import Image
S=1024;H,Wd=22*S,17*S
cl=np.memmap('cl.dat','uint8','r',shape=(H,Wd)); lum=np.memmap('lum.dat','uint8','r',shape=(H,Wd))
f=8; h,w=H//f,Wd//f; A=np.zeros((h,w),'float32');M=A.copy()
for y in range(0,H,S):
    c=cl[y:y+S]; g=(c==1)
    A[y//f:(y+S)//f]=cv2.resize((lum[y:y+S]*g).astype('float32'),(w,S//f),interpolation=cv2.INTER_AREA); M[y//f:(y+S)//f]=cv2.resize(g.astype('float32'),(w,S//f),interpolation=cv2.INTER_AREA)
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
fine=G(A,1.2)/np.maximum(G(M,1.2),1e-2); broad=G(A,45)/np.maximum(G(M,45),1e-2)
d=np.where(G(M,1.2)>.08,fine-broad,0)*np.clip(G(M,2)*1.6,0,1)
print(np.percentile(d[M>.5],[1,5,50,95,99]))
v=np.clip(128+d*3.4,0,255).astype('uint8'); 
a=np.clip(np.abs(d)*7,0,150).astype('uint8'); rgb=np.where(d>0,255,0).astype('uint8')
im=np.dstack([np.where(d>0,255,10),np.where(d>0,255,20),np.where(d>0,235,30),a]).astype('uint8')
Image.fromarray(im,'RGBA').save('relief.webp',quality=70,method=6); print(im.shape); import os; print(os.path.getsize('relief.webp'))

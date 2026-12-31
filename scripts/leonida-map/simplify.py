import json,os,numpy as np,cv2,math
import trace_ as T
S=1024;X0,Y0=4,4;H,Wd=22*S,17*S
cl=np.memmap('cl.dat','uint8','r',shape=(H,Wd)); lum=np.memmap('lum.dat','uint8','r',shape=(H,Wd))
def block(a,x,y,w,fill):
    o=np.full((w,w),fill,'uint8'); x-=X0*S;y-=Y0*S
    a0,b0,a1,b1=max(x,0),max(y,0),min(x+w,Wd),min(y+w,H)
    if a1>a0 and b1>b0: o[b0-y:b1-y,a0-x:a1-x]=a[b0:b1,a0:a1]
    return o
ell=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
import sys
for z,f in(((1,16),) if 'one' in sys.argv else ((4,2),(3,4),(2,8))):
    os.makedirs(f'out/{z}',exist_ok=True); tot=0;n=0;mx=0
    for ty in range(Y0*S//(S*f),math.ceil((Y0*S+H)/(S*f))):
        for tx in range(X0*S//(S*f),math.ceil((X0*S+Wd)/(S*f))):
            b=32; w=(S+2*b)*f; c=block(cl,(tx*S-b)*f,(ty*S-b)*f,w,0); l=block(lum,(tx*S-b)*f,(ty*S-b)*f,w,142)
            if not (c.any() or (l!=142).any()): continue
            g=T.nearest(c,c<4); area=lambda m:cv2.resize(m.astype('float32'),(S+2*b,S+2*b),interpolation=cv2.INTER_AREA)
            road=((c>=6)&(c<9)).astype('uint8'); hw=(c==7).astype('uint8')
            if f>2:
                # town streets thin out as you zoom out; country roads stay whole
                town=cv2.resize(cv2.blur(cv2.resize((g==2).astype('uint8')*255,None,fx=1/8,fy=1/8,interpolation=cv2.INTER_AREA),(31,31)),(w,w))>90
                op=lambda n:cv2.morphologyEx(road,cv2.MORPH_OPEN,ell(n))
                keep=np.where(town,op({4:7,8:11,16:15}[f]),op({4:3,8:5,16:7}[f])).astype('uint8'); keep=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,ell(9))
                n_,lb,st,_=cv2.connectedComponentsWithStats(keep,connectivity=8); big=np.maximum(st[:,2],st[:,3])>{4:110,8:330,16:900}[f]; big[0]=False
                keep=big[lb].astype('uint8')
                if f==8: keep=cv2.dilate(keep,ell(3))
                if f==16: keep=cv2.dilate(keep,ell(7))
                road=keep|hw
            hw=cv2.morphologyEx(hw,cv2.MORPH_CLOSE,ell(9))&cv2.dilate(hw,ell(3)) if f<8 else cv2.dilate(cv2.morphologyEx(hw,cv2.MORPH_CLOSE,ell(9)),ell(5 if f==8 else 13))
            def nb(m,s):
                q=area(l*m.astype('uint8')); a=area(m); return cv2.GaussianBlur(q,(0,0),s)/np.maximum(cv2.GaussianBlur(a,(0,0),s),1e-3)
            W=area(g==0); G=area(g==1); wl=nb(c==0,1.5); gl=nb(c==1,2.2)
            F=dict(deep=((W>.5)&(wl<138.5)).astype('float32'),shal=((W>.4)&(wl>148)).astype('float32'),land=1-W,sand=area(g==3),green=G,gdk=((G>.5)&(gl<137)).astype('float32'),glt=((G>.5)&(gl>151.5)).astype('float32'))
            if f<8: F.update(bld=area((c==4)|(c==5)))
            if f<4: F.update(roof=area(c==5))
            F.update(rail=area(cv2.dilate((c==9).astype('uint8'),ell(3 if f<8 else 7))))
            F.update(road=area(road),run=area(c==8),hwy=area(hw))
            lv=dict(rail=.36,road={2:.42,4:.33,8:.3,16:.3}[f],hwy={2:.4,4:.32,8:.3,16:.32}[f])
            T.SIG.update(road=.6,hwy=.6,bld=.5,land=.6,green=.6,sand=.6); T.MINA.update(road=8 if f==2 else 14,bld=8,roof=10,land=8,green=25,shal=60)
            t={k:p for k,m in F.items() if (p:=T.path(m,k,b,S,lv.get(k,.5),curve=False))}
            if t:
                j=json.dumps(t,separators=(',',':')); open(f'out/{z}/{tx}-{ty}.json','w').write(j); tot+=len(j);n+=1;mx=max(mx,len(j))
    print(z,n,tot/1e6,mx)

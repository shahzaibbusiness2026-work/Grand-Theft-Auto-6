"""Vice City International: apron, grass between the taxiways and runway paint, which the source map shows in one flat colour."""
import numpy as np,cv2
S=1024;H,W=22*S,17*S;K=1400/32768
# corners in metres from the north-west corner of the area below
AT=np.array([530/K-4096,690/K-4096])
ZONE=np.array([(138,200),(200,170),(420,182),(700,188),(985,228),(1005,320),(1005,380),(985,430),(1000,640),(1012,770),(1005,900),(940,935),(840,880),(640,800),(600,750),(380,660),(300,580),(180,500),(140,400)])*2
APRON=np.array([(612,345),(990,345),(1010,760),(935,768),(870,755),(620,578),(556,540),(556,432)])*2
def make(cl):
    z=np.zeros((H,W),'uint8'); cv2.fillPoly(z,[(ZONE+AT).astype('int32')],2); cv2.fillPoly(z,[(APRON+AT).astype('int32')],1)
    o=np.memmap('zone.dat','uint8','w+',shape=(H,W)); o[:]=z; o.flush()
    marks=[]; x0,y0=AT.astype(int); r=(cl[y0:y0+2100,x0:x0+2300]==8).astype('uint8'); n,l,s,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(r,cv2.MORPH_CLOSE,np.ones((9,9),'uint8')),connectivity=8)
    for i in np.argsort(-s[1:,4])[:2]+1:
        p=np.argwhere(l==i)[:,::-1].astype('float64')+[x0,y0]; c=p.mean(0); u=np.linalg.eigh(np.cov((p-c)[::20].T))[1][:,1]; v=np.array([-u[1],u[0]]); a=(p-c)@u; b=(p-c)@v
        lo,hi=a.min(),a.max(); mid=np.abs(a)<300; w=np.percentile(b[mid],99)-np.percentile(b[mid],1); c=c+v*np.median(b[mid])
        box=lambda t,q,L,B:marks.append(np.array([c+u*(t+i_*L/2)+v*(q+j*B/2) for i_,j in((-1,-1),(1,-1),(1,1),(-1,1))]))
        A,Z=lo+118,hi-118
        for q in(-1,1): box((A+Z)/2,q*(w/2-2.5),Z-A,1)
        for t in np.arange(A+70,Z-70,60): box(t+15,0,32,1)
        for e,d in((A,1),(Z,-1)):
            for q in range(8): box(e+d*18,(q-3.5)*(w-9)/8,30,w*.055)
            for q in(-1,1): box(e+d*300,q*w*.2,45,6)
    return marks

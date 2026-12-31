import json,os,sys,numpy as np,cv2
from multiprocessing import Pool
import trace_shapes as T
os.makedirs('out/5',exist_ok=True)
N=4; S=1024; X0,X1,Y0,Y1=4,21,4,26   # 1024px tiles at level 5
H,Wd=(Y1-Y0)*S,(X1-X0)*S
def job(a):
    cv2.setNumThreads(1); x,y=a; t,cl,lum=T.tile(5,x,y)
    m=np.memmap('cl.dat','uint8','r+',shape=(H,Wd)); l=np.memmap('lum.dat','uint8','r+',shape=(H,Wd))
    m[(y-Y0)*S:(y-Y0+1)*S,(x-X0)*S:(x-X0+1)*S]=cl; l[(y-Y0)*S:(y-Y0+1)*S,(x-X0)*S:(x-X0+1)*S]=lum; m.flush(); l.flush()
    if t: open(f'out/5/{x}-{y}.json','w').write(json.dumps(t,separators=(',',':')))
    return len(json.dumps(t)) if t else 0
if __name__=='__main__':
    for f in('cl.dat','lum.dat'): np.memmap(f,'uint8','w+',shape=(H,Wd)).flush()
    with Pool(2) as p: r=p.map(job,[(x,y) for y in range(Y0,Y1) for x in range(X0,X1)],chunksize=4)
    print(len([v for v in r if v]),sum(r)/1e6,max(r))

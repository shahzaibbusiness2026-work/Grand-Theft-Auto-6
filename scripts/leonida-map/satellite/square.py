"""Turns a traced building outline into a clean footprint: straight walls and square corners."""
import numpy as np,cv2
def _iou(a,b,z=4):
    a,b=np.asarray(a)*z,np.asarray(b)*z
    m=np.vstack([a,b]); o=np.floor(m.min(0))-2; w,h=(np.ceil(m.max(0))-o+3).astype(int)
    A,B=np.zeros((h,w),'uint8'),np.zeros((h,w),'uint8')
    cv2.fillPoly(A,[np.round(a-o).astype('int32')],1); cv2.fillPoly(B,[np.round(b-o).astype('int32')],1)
    return (A&B).sum()/max(1,(A|B).sum())
def _snap(p,t):
    c,s=np.cos(t),np.sin(t); q=p@np.array([[c,-s],[s,c]]); n=len(q); e=[]
    for i in range(n):
        a,b=q[i],q[(i+1)%n]; d=b-a; L=np.hypot(*d)
        if L<1e-6: continue
        k=0 if abs(d[1])<=abs(d[0])*.6 else 1 if abs(d[0])<=abs(d[1])*.6 else 2
        if k<2 and e and e[-1][0]==k:
            o=e[-1]; w=o[2]+L; o[1]=(o[1]*o[2]+(a[1-k]+b[1-k])/2*L)/w; o[2]=w
        else: e.append([k,(a[1-k]+b[1-k])/2 if k<2 else 0,L,a,d])
    if len(e)>1 and e[0][0]==e[-1][0]<2:
        o,l=e[0],e.pop(); o[1]=(o[1]*o[2]+l[1]*l[2])/(o[2]+l[2])
    if len(e)<4: return None
    def line(v):
        if v[0]==0: return np.array([0.,1.]),v[1]
        if v[0]==1: return np.array([1.,0.]),v[1]
        m=np.array([-v[4][1],v[4][0]])/v[2]; return m,m@v[3]
    r=[]
    for i in range(len(e)):
        (a,x),(b,y)=line(e[i-1]),line(e[i]); D=a[0]*b[1]-a[1]*b[0]
        if abs(D)<.2: return None
        r.append([(x*b[1]-y*a[1])/D,(a[0]*y-b[0]*x)/D])
    return np.array(r)@np.array([[c,s],[-s,c]])
def square(ring):
    """ring: outline points in metres. Returns the cleaned outline."""
    p=np.asarray(ring,'float32').reshape(-1,2); (_,(w,h),a)=cv2.minAreaRect(p); area=abs(cv2.contourArea(p))
    if area<14: return p
    M,R=cv2.minEnclosingCircle(p); per=cv2.arcLength(cv2.approxPolyDP(p,.5,True),True)
    fine=lambda e:cv2.approxPolyDP(p,e,True)[:,0]
    # roundish things such as tanks and arenas keep a smooth outline
    if R>2 and area/(np.pi*R*R)>.8 and 4*np.pi*area/per**2>.8:
        r=np.sqrt(area/np.pi); k=max(16,min(72,int(r*1.5))); t=np.arange(k)*2*np.pi/k; c=p.mean(0); return np.stack([c[0]+r*np.cos(t),c[1]+r*np.sin(t)],1)
    box=cv2.boxPoints((cv2.minAreaRect(p)[0],(w*.985,h*.985),a))
    if area/max(1,w*h)>(.8 if area<250 else .9) and _iou(p,box)>(.8 if area<250 else .92): return box
    if 0: return cv2.boxPoints(cv2.minAreaRect(p))*.96+p.mean(0)*.04 if 0 else cv2.boxPoints(((cv2.minAreaRect(p)[0]),(w*.965,h*.965),a))
    # roundish things such as tanks and arenas keep a smooth outline
    per=cv2.arcLength(p,True)
    if 4*np.pi*area/per**2>.80 and area/max(1,w*h)<.83: 
        m=cv2.minEnclosingCircle(p); 
        if area/(np.pi*m[1]**2)>.84:
            r=np.sqrt(area/np.pi); k=max(16,min(64,int(r*1.5))); t=np.arange(k)*2*np.pi/k; M=p.mean(0); return np.stack([M[0]+r*np.cos(t),M[1]+r*np.sin(t)],1)
    best=None
    for eps in((1.3,2.0,3.0) if area<3000 else (1.8,2.8,4.)):
        q=cv2.approxPolyDP(p,eps,True)[:,0].astype('float64')
        if len(q)<4: continue
        d=np.roll(q,-1,0)-q; L=np.hypot(d[:,0],d[:,1]); th=np.arctan2(d[:,1],d[:,0]); t=np.angle((L**1.5*np.exp(4j*th)).sum())/4
        r=_snap(q,t)
        if r is None or not np.isfinite(r).all() or np.abs(r-q.mean(0)).max()>np.abs(q-q.mean(0)).max()*1.25: continue
        v=_iou(p,r)-.004*len(r)
        if best is None or v>best[0]: best=(v,r)
    if best and best[0]+.004*len(best[1])>(.88 if area<250 else .95): return best[1]
    return fine(.6)

import sys; sys.path.insert(0,'..')
"""Removes thin slivers of sea between ships and quays that were drawn as swimming pools."""
import json,glob,re,numpy as np,cv2
from detail import mm,X0,Y0,S
cl=mm('../cl.dat'); small=(cl[::8,::8]==0).astype('uint8'); n,lb,st,_=cv2.connectedComponentsWithStats(small,connectivity=8); sea=cv2.dilate((st[:,4]>400)[lb].astype('uint8')*small,np.ones((11,11),'uint8')); gone=kept=0
b=((cl==4)|(cl==5)).astype('uint8'); bn,bl,bs,_=cv2.connectedComponentsWithStats(b,connectivity=4); w=cv2.dilate((cl==0).astype('uint8'),np.ones((9,9),'uint8')); wn=np.bincount(bl[(w>0)&(b>0)],minlength=bn); ship=(wn>bs[:,4]*.2)&(bs[:,4]>900)&(np.minimum(bs[:,2],bs[:,3])>20); ship[0]=False; print('ships and platforms',ship.sum()); del w
hull=np.zeros(cl.shape,'uint8')
for i in np.where(ship)[0]:
    X,Y,Wd,Hg,_=bs[i]; a,c=max(Y-14,0),max(X-14,0); q=(bl[a:Y+Hg+14,c:X+Wd+14]==i).astype('uint8'); hull[a:Y+Hg+14,c:X+Wd+14]|=cv2.dilate(q,np.ones((23,23),'uint8'))
del bl,b
for f in glob.glob('out/*.json'):
    d=json.load(open(f))
    if 'po' not in d: continue
    x,y=map(int,f[4:-5].split('-')); out=''
    for sub in re.findall(r'M[^M]*',d['po']):
        v=np.array([int(k) for k in re.findall(r'-?\d+',sub)]).reshape(-1,2).cumsum(0).astype('float32'); A=abs(cv2.contourArea(v)); P=cv2.arcLength(v,True); c=v.mean(0)/4+[(x-X0)*S,(y-Y0)*S]; X,Y=int(c[0]//8),int(c[1]//8)
        yy,xx=min(int(c[1]),cl.shape[0]-1),min(int(c[0]),cl.shape[1]-1)
        if hull[yy,xx] and sea[min(Y,sea.shape[0]-1),min(X,sea.shape[1]-1)]: gone+=1
        else: out+=sub; kept+=1
    d['po']=out
    if not out: del d['po']
    json.dump(d,open(f,'w'),separators=(',',':'))
print('removed',gone,'kept',kept)

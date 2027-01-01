import json,re,sys,numpy as np,cv2,random,subprocess,os
import trace_ as T
from fine_tiles import grab6
def rast(p):
    m=np.zeros((2048,2048),'uint8'); P=[]
    for sub in re.findall(r'M[^M]*',p):
        x=y=0;pts=[]
        for o,a in re.findall(r'([Mlqz])([^Mlqz]*)',sub):
            v=[int(k) for k in re.findall(r'-?\d+',a)]
            if o=='M':x,y=v;pts.append((x,y))
            elif o=='l':
                for i in range(0,len(v),2):x+=v[i];y+=v[i+1];pts.append((x,y))
            elif o=='q':
                for i in range(0,len(v),4):
                    c=(x+v[i],y+v[i+1]);e=(x+v[i+2],y+v[i+3]);pts+=[((x+2*c[0]+e[0])/4,(y+2*c[1]+e[1])/4),e];x,y=e
        P.append(np.round(np.array(pts)/2*16).astype('int32'))
    cv2.fillPoly(m,P,1,shift=4);return m>0
R='/home/claude/grand-theft-auto-6'; G=lambda f:json.loads(subprocess.run(['git','-C',R,'show',f'origin/main:public/maps/taish-leonida-v2/{f}'],capture_output=True,text=True).stdout)
fs=sorted(os.listdir(R+'/public/maps/taish-leonida-v2/5'));random.seed(4);fs=random.sample(fs,45)
S={}
for f in fs:
    x,y=map(int,f[:-5].split('-'));c=T.dists(cv2.bilateralFilter(grab6(x*1024,y*1024,1024,1024),5,18,3))[0].argmin(0)
    tr=dict(land=c!=0,roads=(c>=6),buildings=(c==4)|(c==5)); tr['roads']=cv2.morphologyEx(tr['roads'].astype('uint8'),cv2.MORPH_OPEN,np.ones((3,3)))>0; tr['buildings']=cv2.morphologyEx(tr['buildings'].astype('uint8'),cv2.MORPH_OPEN,np.ones((5,5)))>0
    for w,g in(('before',G),('after',lambda p:json.load(open(R+'/public/maps/taish-leonida-v2/'+p)))):
        a=g('5/'+f);s=g('satellite/live/'+f);z=lambda d,ks:np.logical_or.reduce([rast(d[k]) for k in ks if k in d] or [np.zeros((2048,2048),bool)])
        for k,o in(('land',z(a,['land'])),('roads',z(a,['road','run'])),('buildings',z(s,['b1','b2','b3','b4','b5','b6','el','rail','pi']))):
            t=tr[k]; q=S.setdefault((k,w),[0,0]); q[0]+=(o&t).sum(); q[1]+=(o|t).sum()
for k,v in S.items(): print(*k,'%.1f%%'%(100*v[0]/v[1]))

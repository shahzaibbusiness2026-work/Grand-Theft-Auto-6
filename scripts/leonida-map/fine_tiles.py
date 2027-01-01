import os,sys,numpy as np,cv2
from PIL import Image
import trace_ as T
R='/tmp/gtadb/gtadb.org/maps/tiles/6/day/6/'
def grab6(x,y,w,h):
    """RGB at 2 px per metre; x,y,w,h in metres."""
    X,Y,W,H=x*2,y*2,w*2,h*2; o=np.empty((H,W,3),'uint8'); o[:]=(47,144,176)
    for j in range(Y//256,(Y+H-1)//256+1):
        for i in range(X//256,(X+W-1)//256+1):
            p=f'{R}6,{j},{i}.jpg'
            if not os.path.exists(p): continue
            t=np.array(Image.open(p).convert('RGB')); a,b=i*256-X,j*256-Y
            x0,y0=max(a,0),max(b,0); x1,y1=min(a+256,W),min(b+256,H); o[y0:y1,x0:x1]=t[y0-b:y1-b,x0-a:x1-a]
    return o
def classes6(im):
    D,l=T.dists(cv2.bilateralFilter(im,5,18,3)); return D.argmin(0).astype('uint8'),D
if __name__=='__main__':
    k=32768/1400; out=[]
    pal=np.array([[47,143,175],[100,150,120],[160,165,170],[200,190,150],[60,60,200],[120,120,255],[255,255,255],[255,220,80],[0,0,0]],'uint8')
    for x,y in((334,606),(760,721),(636,651),(779,612),(672,690)):
        im=grab6(int(x*k)-200,int(y*k)-160,400,320); c,_=classes6(im); out.append(np.hstack([im,pal[c]]))
    Image.fromarray(np.vstack(out)).save('/home/claude/work/off/c6.png')

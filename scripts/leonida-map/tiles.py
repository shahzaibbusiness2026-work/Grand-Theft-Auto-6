import sys,os
from PIL import Image
T=str(__import__('pathlib').Path(__file__).resolve().parents[2]/'.map-source/gtadb-official-day/tiles')
def mos(z,x0,y0,n,m):
    S=Image.new('RGB',(256*n,256*m),(47,144,176))
    for i in range(n):
        for j in range(m):
            p=f'{T}/{z}/{z},{y0+j},{x0+i}.jpg'
            if os.path.exists(p): S.paste(Image.open(p).convert('RGB'),(256*i,256*j))
    return S
if __name__=='__main__':
    z,cx,cy,n=int(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4])
    t=4*2**z; mos(z,int(cx/1400*t)-n//2,int(cy/1400*t)-n//2,n,n).save(sys.argv[5])

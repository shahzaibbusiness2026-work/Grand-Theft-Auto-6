import os,numpy as np; from PIL import Image
Image.MAX_IMAGE_PIXELS=None; W,H=17,22; O='img'; os.makedirs(O,exist_ok=True)
f2=np.zeros((H*512,W*512,3),'uint8')
for y in range(H):
    for x in range(W): f2[y*512:(y+1)*512,x*512:(x+1)*512]=np.asarray(Image.open(f'bake/{x+4}-{y+4}.png').convert('RGB').resize((512,512),Image.LANCZOS))
im=Image.fromarray(f2); tot=0; lv={}
for name,m,q in(('2',2,66),('4',4,70),('8',8,74)):
    I=im if m==2 else im.resize((im.width*2//m,im.height*2//m),Image.LANCZOS); os.makedirs(f'{O}/{name}',exist_ok=True); lv[name]=[]; g=512*m
    for ty in range(4096//g,-(-(4096+22528)//g)):
        for tx in range(4096//g,-(-(4096+17408)//g)):
            x0=(tx*g-4096)//m; y0=(ty*g-4096)//m; t=Image.new('RGB',(512,512),(14,54,77)); b=(max(0,x0),max(0,y0),min(I.width,x0+512),min(I.height,y0+512)); c=I.crop(b); 
            if np.asarray(c).std((0,1)).max()<2.2 and m==2: continue
            t.paste(c,(b[0]-x0,b[1]-y0)); p=f'{O}/{name}/{tx}-{ty}.webp'; t.save(p,quality=84 if np.asarray(c).std((0,1)).max()<9 else q,method=6); tot+=os.path.getsize(p); lv[name].append(f'{tx}-{ty}')
base=im.resize((1088,1408),Image.LANCZOS); base.save(O+'/base.webp',quality=78,method=6); im.resize((2176,2816),Image.LANCZOS).save('whole.png')
import json; json.dump(lv,open('levels.json','w')); print(tot/1e6,{k:len(v) for k,v in lv.items()},os.path.getsize(O+'/base.webp'),base.getpixel((2,2)),base.getpixel((1085,2)))

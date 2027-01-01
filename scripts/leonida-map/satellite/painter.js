/* Satellite painter. All measurements in metres; one tile is 1024 m wide and path units are quarter metres. */
const TILE=1024,PX=4;
function carSprites(){const c=document.createElement('canvas');c.width=10*48;c.height=28;const x=c.getContext('2d');const col=['#f2f2f0','#d9dadb','#1d1f23','#8c9197','#b3261e','#23487a','#e8e6df','#3a3d42','#c9a227','#5b6b5a'];
 col.forEach((k,i)=>{const X=i*48;x.fillStyle='rgba(8,10,14,.42)';x.beginPath();x.roundRect(X+7,8,38,17,5);x.fill();x.fillStyle=k;x.beginPath();x.roundRect(X+4,4,37,16,5);x.fill();x.fillStyle='rgba(12,18,26,.82)';x.fillRect(X+26,6,5,12);x.fillRect(X+9,6.5,4,11);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(X+14,6,11,5)});return c}
function mips(img){const m=[img];let w=img.width;while(w>16){w>>=1;const c=document.createElement('canvas');c.width=c.height=w;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(m[m.length-1],0,0,w,w);m.push(c)}return m}
/* view: {scale: device px per metre, x,y: device px of world origin}. tiles: [{x,y (metres), d: {layer: Path2D|number[]}}] */
function paintSatellite(ctx,W,H,view,tiles,A,opt={}){
 const s=view.scale,u=s/PX;
 const fill=n=>{const m=A.tex[n];const lv=Math.max(0,Math.min(m.length-1,Math.floor(Math.log2(Math.max(1,PX/s*0.9)))));const p=ctx.createPattern(m[lv],'repeat');p.setTransform(new DOMMatrix([m[0].width/m[lv].width,0,0,m[0].width/m[lv].width,0,0]));return p};
 const at=t=>ctx.setTransform(u,0,0,u,view.x+t.x*s,view.y+t.y*s);
 ctx.setTransform(u,0,0,u,view.x,view.y);ctx.fillStyle=fill('sea');ctx.fillRect(-view.x/u,-view.y/u,W/u,H/u);
 const layer=(k,f,each)=>{for(const t of tiles){if(!t.d[k])continue;at(t);if(each)each(t,k);else{ctx.fillStyle=f;ctx.fill(t.d[k],'evenodd')}}};
 const inTile=(t,fn)=>{ctx.save();at(t);ctx.beginPath();ctx.rect(0,0,TILE*PX,TILE*PX);ctx.clip();fn();ctx.restore()};
 layer('land',fill('town'));layer('sand',fill('sand'));layer('green',fill('scrub'));layer('glt',fill('field'));layer('if',fill('field'));layer('ap',fill('road'));layer('ap',0,t=>inTile(t,()=>{ctx.fillStyle='rgba(208,205,197,.52)';ctx.fill(t.d.ap,'evenodd')}));layer('gdk',fill('forest'));
 /* wet edge and surf */
 if(s>.6)layer('land',0,t=>inTile(t,()=>{ctx.lineWidth=2.4*PX;ctx.strokeStyle='rgba(235,240,232,.20)';ctx.stroke(t.d.land)}));
 ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(A.macro,view.x+4096*s,view.y+4096*s,17408*s,22528*s);
 {const l=view.x+4096*s,t=view.y+4096*s,r=l+17408*s,b=t+22528*s;ctx.fillStyle='rgba(6,34,58,.62)';if(l>0)ctx.fillRect(0,0,l,H);if(r<W)ctx.fillRect(r,0,W-r,H);const a=Math.max(0,l),z=Math.min(W,r);if(z>a){if(t>0)ctx.fillRect(a,0,z-a,t);if(b<H)ctx.fillRect(a,b,z-a,H-b)}}
 layer('pi','#a9a59b');layer('po','#4fb9c6');
 layer('rail','#847a70');if(s>1.6)layer('rail',0,t=>inTile(t,()=>{ctx.lineWidth=.5*PX;ctx.strokeStyle='rgba(40,34,32,.6)';ctx.stroke(t.d.rail)}));
 if(s>1.2)layer('road',0,t=>inTile(t,()=>{ctx.lineWidth=2.6*PX;ctx.strokeStyle='rgba(186,181,170,.8)';ctx.stroke(t.d.road)}));
 layer('road',fill('road'));for(const[k,c]of[['hwy','rgba(158,154,146,.40)'],['run','rgba(34,36,40,.45)']])layer(k,0,t=>inTile(t,()=>{ctx.fillStyle=c;ctx.fill(t.d[k],'evenodd')}));
 layer('rm',0,t=>inTile(t,()=>{ctx.fillStyle='rgba(240,240,234,.82)';ctx.fill(t.d.rm)}));
 if(s>1.6)layer('hwy',0,t=>inTile(t,()=>{ctx.lineWidth=.5*PX;ctx.strokeStyle='rgba(240,236,214,.34)';ctx.stroke(t.d.hwy)}));
 if(s>1.6)for(const t of tiles){const a=t.d.ln;if(!a)continue;at(t);ctx.fillStyle='rgba(240,232,196,.78)';for(let i=0;i<a.length;i+=3){const g=a[i+2]*Math.PI/256,c=Math.cos(g),q=Math.sin(g);ctx.save();ctx.translate(a[i],a[i+1]);ctx.rotate(g);ctx.fillRect(-6,-.35,12,.7);ctx.restore()}}
 if(s>.9)for(const t of tiles){const a=t.d.ca;if(!a)continue;at(t);for(let i=0;i<a.length;i+=4){ctx.save();ctx.translate(a[i],a[i+1]);ctx.rotate(a[i+2]*Math.PI/256);ctx.drawImage(A.cars,a[i+3]*48,0,48,28,-10.2,-5.2,22,12.8);ctx.restore()}}
 layer('sh','rgba(10,14,24,.46)',t=>inTile(t,()=>{ctx.fillStyle='rgba(10,14,24,.46)';ctx.fill(t.d.sh,'evenodd')}));
 layer('el','#a8a49b');if(s>1)layer('el',0,t=>inTile(t,()=>{ctx.lineWidth=.9*PX;ctx.strokeStyle='rgba(52,50,50,.55)';ctx.stroke(t.d.el)}));
 for(const k of['b2','b3','b4','b5','b6'])layer(k,fill('roof'));layer('b1',fill('tile'));
 const tint=(k,c)=>layer(k,0,t=>inTile(t,()=>{ctx.fillStyle=c;ctx.fill(t.d[k],'evenodd')}));tint('b2','rgba(92,86,82,.46)');tint('b4','rgba(150,118,84,.30)');tint('b5','rgba(70,76,86,.34)');tint('b6','rgba(34,36,42,.58)');tint('roof','rgba(255,253,246,.16)');
 if(s>1){for(const k of['b1','b2','b3','b4','b5','b6'])layer(k,0,(t)=>inTile(t,()=>{ctx.lineWidth=.55*PX;ctx.strokeStyle='rgba(28,28,32,.42)';ctx.translate(.35*PX,.35*PX);ctx.stroke(t.d[k]);ctx.translate(-.7*PX,-.7*PX);ctx.strokeStyle='rgba(255,252,240,.5)';ctx.stroke(t.d[k])}))}
 if(s>.35)for(const t of tiles){const a=t.d.tr;if(!a)continue;at(t);for(let i=0;i<a.length;i+=3){const v=a[i+2]&7,w=a[i+2]>>3;ctx.drawImage(A.trees,v*96,w*96,96,96,a[i]-26.7,a[i+1]-26.7,64,64)}}
 ctx.setTransform(1,0,0,1,0,0);
}

/* ── BACKGROUND MESH: settings are below its pictures ── */

const PICTURES=[
"/images/mesh-01.webp",
"/images/mesh-02.webp",
"/images/mesh-03.webp",
"/images/mesh-04.webp",
"/images/mesh-05.webp",
"/images/mesh-06.webp",
"/images/mesh-07.webp",
"/images/mesh-08.webp",
"/images/mesh-09.webp",
"/images/mesh-10.webp",
"/images/mesh-11.webp",
"/images/mesh-12.webp",
"/images/mesh-13.webp",
"/images/mesh-14.webp",
"/images/mesh-15.webp",
"/images/mesh-16.webp",
"/images/mesh-17.webp",
"/images/mesh-18.webp",
"/images/mesh-19.webp",
"/images/mesh-20.webp",
"/images/mesh-21.webp"
];
const LINEWORK=[1, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1];
{
/* ── COLOURS ── paper: background, line: triangle colour, ink: photo colour */
const PALETTES={
  hansmeyer:{paper:'#040507',line:'74,144,184',ink:'rgb(120,186,224)',photo:1.5,fill:2.3,edge:1.8,dark:true}
};
const PAL=PALETTES['hansmeyer'];
/* ── SETTINGS ── */
const STRENGTH=.24;     // how visible the pictures are (0 to 1)
const PHOTOS=.42;       // share of triangles that hold a picture
const SIZE=158;         // resting triangle size in pixels
const FILL=.55;          // how much of the screen the clusters cover (0 to 1); the rest is empty
const LENS=2.6;         // mouse effect: 0 = none, higher = larger near, smaller away
const HOLD=6;           // average seconds a picture stays
const FLOAT=13;         // drifting speed

const cv=document.getElementById('mesh'),ctx=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
const raw=PICTURES.map(s=>{const i=new Image();i.src=s;return i});let pics=[];
document.body.style.background=PAL.paper;
// Recolours each picture. On dark paper photos glow from their light parts, drawings from their lines.
function colour(im,n){const c=document.createElement('canvas');c.width=c.naturalWidth=im.naturalWidth;c.height=c.naturalHeight=im.naturalHeight;const x=c.getContext('2d');
  if(PAL.dark&&!LINEWORK[n]){x.fillStyle=PAL.ink;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-out';x.drawImage(im,0,0)}
  else{x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=PAL.ink;x.fillRect(0,0,c.width,c.height)}return c}
const rand=(a,b)=>a+Math.random()*(b-a),EDGE=80;
let W=0,H=0,gap=SIZE,pts=[],tris=new Map(),bag=[],last=0,since=9,clock=0;
const lens={x:0,y:0,tx:0,ty:0,k:0,on:false,held:false};

// Pictures are dealt like cards, so each appears before any repeats.
function deal(not){
  const tint=rand(0,1)**2*.17,hue=PAL.accents?PAL.accents[Math.floor(tint*1e5)%PAL.accents.length]:PAL.line;
  if(Math.random()>PHOTOS) return {i:-1,tint,hue};
  if(!bag.length) bag=pics.map((_,i)=>i).sort(()=>Math.random()-.5);
  if(bag.length>1&&bag[bag.length-1]===not) bag.unshift(bag.pop());
  return {i:bag.pop(),tint:.03,fx:Math.random(),fy:Math.random(),zoom:rand(1,1.4)};
}
const wait=()=>rand(.5,1.5)*HOLD;

// Only stops points sitting on top of each other; uneven spacing is what makes clusters and gaps.
function spread(f){
  const m=gap*.62;
  for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
    const p=pts[i],q=pts[j],dx=p.bx-q.bx,dy=p.by-q.by; if(Math.abs(dx)>m||Math.abs(dy)>m)continue;
    const d=Math.hypot(dx,dy)||1; if(d<m){const g=(m-d)/d*f;p.bx+=dx*g;p.by+=dy*g;q.bx-=dx*g;q.by-=dy*g}
  }
  for(const p of pts){p.bx=Math.max(-EDGE,Math.min(W+EDGE,p.bx));p.by=Math.max(-EDGE,Math.min(H+EDGE,p.by))}
}
function scatter(){
  gap=SIZE*Math.min(1,.36+W/2000);
  const n=Math.min(170,Math.round((W+2*EDGE)*(H+2*EDGE)/(gap*gap*.9)));
  pts=Array.from({length:n},()=>({bx:rand(-EDGE,W+EDGE),by:rand(-EDGE,H+EDGE),x:0,y:0,rx:0,ry:0,vx:rand(-1,1),vy:rand(-1,1),depth:rand(.5,1.5),ph:rand(0,6.3),w:rand(.25,.6)}));
  for(let k=0;k<60;k++) spread(.25);
  tris.clear(); since=9; level=null;
}

// Delaunay triangulation (Bowyer-Watson).
function delaunay(){
  const n=pts.length,P=[...pts.map(p=>({x:p.rx,y:p.ry})),{x:-9e3,y:-9e3},{x:9e3+W,y:-9e3},{x:W/2,y:2e4+H}];
  const circ=(a,b,c)=>{const A=P[a],B=P[b],C=P[c],d=2*(A.x*(B.y-C.y)+B.x*(C.y-A.y)+C.x*(A.y-B.y));if(Math.abs(d)<1e-9)return null;
    const a2=A.x*A.x+A.y*A.y,b2=B.x*B.x+B.y*B.y,c2=C.x*C.x+C.y*C.y,x=(a2*(B.y-C.y)+b2*(C.y-A.y)+c2*(A.y-B.y))/d,y=(a2*(C.x-B.x)+b2*(A.x-C.x)+c2*(B.x-A.x))/d;
    return {v:[a,b,c],x,y,r:(A.x-x)**2+(A.y-y)**2}};
  let T=[circ(n,n+1,n+2)];
  for(let i=0;i<n;i++){
    const edges=new Map(),keep=[];
    for(const t of T){
      if((P[i].x-t.x)**2+(P[i].y-t.y)**2<t.r){const[a,b,c]=t.v;for(const[u,v]of[[a,b],[b,c],[c,a]]){const k=Math.min(u,v)+'-'+Math.max(u,v);edges.has(k)?edges.set(k,null):edges.set(k,[u,v])}}
      else keep.push(t);
    }
    T=keep; for(const e of edges.values()) if(e){const t=circ(e[0],e[1],i);if(t)T.push(t)}
  }
  return T.map(t=>t.v.sort((a,b)=>a-b)).filter(v=>v[2]<n);
}
// Triangles keep their picture while they live; new ones fade in, old ones fade out.
function retriangulate(){
  const now=new Set();
  for(const v of delaunay()){const k=v.join();now.add(k);const t=tris.get(k);if(t)t.live=true;else tris.set(k,{v,live:true,a:0,edge:rand(-.3,.3),pic:deal(),old:null,mix:1,next:wait()})}
  for(const[k,t]of tris) if(!now.has(k)) t.live=false;
}

// Slow clouds of presence: triangles show where a cloud passes and fade out between clouds.
const seed=rand(0,100);
function presence(x,y){
  const u=x/gap*.78,v=y/gap*.78,c=clock*.05+seed;
  const n=Math.sin(u*.9+c+Math.sin(v*.7-c*.6)*1.3)+Math.sin(v*1.1-c*.8+Math.sin(u*.6+c*.5)*1.5)+.6*Math.sin((u+v)*.7+c*1.2);
  return n/1.3;
}
// Raises or lowers the clouds so the clusters always cover about the FILL share, never nothing or everything.
let level=null;
function balance(dt){
  const l=[];for(const t of tris.values())if(t.live){const[A,B,C]=t.v.map(i=>pts[i]),x=(A.x+B.x+C.x)/3,y=(A.y+B.y+C.y)/3;if(x>0&&x<W&&y>0&&y<H)l.push(presence((A.rx+B.rx+C.rx)/3,(A.ry+B.ry+C.ry)/3)+t.edge)}
  if(!l.length)return; l.sort((a,b)=>b-a); const goal=l[Math.min(l.length-1,Math.floor(l.length*FILL))];
  level=level===null?goal:level+(goal-level)*Math.min(1,dt*.7);
}
// The lens: stretches space around the mouse and squeezes it towards the edges, which stay put.
function bend(p){
  const dx=p.rx-lens.x,dy=p.ry-lens.y;
  const tx=dx>0?(W+EDGE*1.6-lens.x)/dx:dx<0?(-EDGE*1.6-lens.x)/dx:1e9,ty=dy>0?(H+EDGE*1.6-lens.y)/dy:dy<0?(-EDGE*1.6-lens.y)/dy:1e9;
  const t=Math.min(1,1/Math.min(tx,ty)),s=(lens.k+1)/(lens.k*t+1);
  p.x=lens.x+dx*s; p.y=lens.y+dy*s;
}
function paint(t,p,alpha){
  const im=pics[p.i]; if(!im||!im.naturalWidth||alpha<.004) return;
  const [A,B,C]=t.v.map(i=>pts[i]),x0=Math.min(A.x,B.x,C.x),x1=Math.max(A.x,B.x,C.x),y0=Math.min(A.y,B.y,C.y),y1=Math.max(A.y,B.y,C.y);
  const s=Math.max((x1-x0)/im.naturalWidth,(y1-y0)/im.naturalHeight)*p.zoom,w=im.naturalWidth*s,h=im.naturalHeight*s;
  ctx.globalAlpha=Math.min(1,alpha); ctx.drawImage(im,x0-(w-(x1-x0))*p.fx,y0-(h-(y1-y0))*p.fy,w,h);
}
function frame(ms){
  const dt=Math.min(.05,(ms-last)/1000||0); last=ms; clock+=dt;
  // On phones, with no mouse, the lens wanders slowly unless a finger is guiding it.
  if(touch&&!lens.held&&!calm){lens.on=true;lens.tx=W*(.5+.3*Math.sin(clock*.21));lens.ty=H*(.5+.32*Math.sin(clock*.16+1))}
  const e=1-Math.exp(-dt*(touch&&!lens.held?1:5)); lens.x+=(lens.tx-lens.x)*e; lens.y+=(lens.ty-lens.y)*e; lens.k+=((lens.on?LENS*Math.min(1,.5+W/1800):0)-lens.k)*(1-Math.exp(-dt*2.6));
  spread(Math.min(1,dt*.6));
  for(const p of pts){
    const turn=Math.sin(clock*.13*p.depth+p.ph)*.35*dt,c=Math.cos(turn),q=Math.sin(turn),vx=p.vx*c-p.vy*q;p.vy=p.vx*q+p.vy*c;p.vx=vx;
    const go=FLOAT*p.depth*dt/(Math.hypot(p.vx,p.vy)||1);p.bx+=p.vx*go;p.by+=p.vy*go;
    if(p.bx<=-EDGE)p.vx=Math.abs(p.vx);if(p.bx>=W+EDGE)p.vx=-Math.abs(p.vx);if(p.by<=-EDGE)p.vy=Math.abs(p.vy);if(p.by>=H+EDGE)p.vy=-Math.abs(p.vy);
    p.rx=p.bx+Math.sin(clock*p.w+p.ph)*9*p.depth; p.ry=p.by+Math.cos(clock*p.w*.8+p.ph*2)*11*p.depth; bend(p);
  }
  since+=dt; if(since>.15){since=0;retriangulate()}
  balance(dt);
  ctx.globalAlpha=1;ctx.fillStyle=PAL.paper;ctx.fillRect(0,0,W,H);
  for(const p of pts)p.seen=0;
  for(const[k,t]of tris){
    t.a+=((t.live?1:0)-t.a)*Math.min(1,dt*1.8); if(!t.live&&t.a<.02){tris.delete(k);continue}
    t.next-=dt; if(t.next<0&&t.live){t.old=t.pic;t.pic=deal(t.old.i);t.mix=0;t.next=wait()+2.4}
    if(t.mix<1) t.mix=Math.min(1,t.mix+dt/2.4); else t.old=null;
    const [A,B,C]=t.v.map(i=>pts[i]);
    const long=Math.max(Math.hypot(A.rx-B.rx,A.ry-B.ry),Math.hypot(B.rx-C.rx,B.ry-C.ry),Math.hypot(C.rx-A.rx,C.ry-A.ry));
    const near=lens.k/(LENS||1)*Math.exp(-(((A.x+B.x+C.x)/3-lens.x)**2+((A.y+B.y+C.y)/3-lens.y)**2)/(2*(Math.min(W,H)*.28)**2));
    const there=presence((A.rx+B.rx+C.rx)/3,(A.ry+B.ry+C.ry)/3)+t.edge-level+near*1.5,show=Math.max(0,Math.min(1,there+.15));
    const a=t.a*show*show*(3-2*show)*Math.max(0,Math.min(1,(gap*2.1-long)/(gap*.8))); if(a<.01) continue;
    for(const p of[A,B,C]) p.seen=Math.max(p.seen,a);
    ctx.save();ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.lineTo(C.x,C.y);ctx.closePath();
    ctx.globalAlpha=a;if(t.old){ctx.fillStyle=`rgba(${t.old.hue||PAL.line},${t.old.tint*(1-t.mix)*PAL.fill})`;ctx.fill()} ctx.fillStyle=`rgba(${t.pic.hue||PAL.line},${t.pic.tint*t.mix*PAL.fill})`;ctx.fill();
    ctx.strokeStyle=`rgba(${PAL.line},${.28*PAL.edge})`;ctx.lineWidth=.6+near*.5;ctx.stroke();ctx.clip();
    const lit=a*STRENGTH*PAL.photo*(1+near*.5);
    if(t.old) paint(t,t.old,lit*(1-t.mix)); paint(t,t.pic,lit*t.mix);
    ctx.restore();
  }
  ctx.fillStyle=`rgba(${PAL.line},.55)`;
  for(const p of pts){ctx.globalAlpha=.22+.78*p.seen;ctx.beginPath();ctx.arc(p.x,p.y,.7+p.depth*.8,0,7);ctx.fill()}
  if(!calm) requestAnimationFrame(frame);
}
function still(){for(let i=0;i<120;i++){last=0;frame(50)}}   // for people who ask for less motion
function resize(){
  const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,2),fresh=Math.abs(w-W)>40||Math.abs(h-H)>160;
  W=w;H=h;cv.width=w*r;cv.height=h*r;ctx.setTransform(r,0,0,r,0,0);
  if(fresh){lens.x=lens.tx=W/2;lens.y=lens.ty=H/2;scatter()} if(calm)still();
}
addEventListener('resize',resize);
const follow=e=>{lens.tx=e.clientX;lens.ty=e.clientY;if(lens.k<.05){lens.x=lens.tx;lens.y=lens.ty}lens.on=true;lens.held=true};
addEventListener('pointermove',follow);addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')follow(e)});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType!=='mouse')lens.held=false});
document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){lens.on=lens.held=false}});
Promise.all(raw.map(i=>i.decode().catch(()=>{}))).then(()=>{pics=raw.map(colour);resize();if(!calm)requestAnimationFrame(frame)});
}

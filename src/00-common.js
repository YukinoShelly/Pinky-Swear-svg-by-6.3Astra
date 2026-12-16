const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path');

// Windows uses the locally installed faces from the original render.
// For a different platform set INK_FONT_DIR and/or INK_CJK_FONT.
const fontDir=process.env.INK_FONT_DIR ||
  (process.env.WINDIR ? path.join(process.env.WINDIR,'Fonts') : path.resolve('fonts'));
const fontMap={
  kaix:'STKAITI.TTF', kai:'simkai.ttf', fang:'STFANGSO.TTF',
  song:'STSONG.TTF', zhong:'STZHONGS.TTF', georgi:'georgiai.ttf', atlasHand:'STXINGKA.TTF'
};
const fallback=[process.env.INK_CJK_FONT, path.join(fontDir,'NotoSerifCJKsc-Regular.otf'),
  '/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc',
  '/System/Library/Fonts/Supplemental/Songti.ttc'].find(p=>p&&fs.existsSync(p));
for(const [name,file] of Object.entries(fontMap)){
  const local=path.join(fontDir,file);
  const selected=fs.existsSync(local)?local:(name==='georgi'?null:fallback);
  if(selected)GlobalFonts.registerFromPath(selected,name);
  else if(name==='kaix')console.warn('未找到指定楷体，将尝试系统字体。可用 INK_CJK_FONT 指向本机中文字体。');
}


const W=1920,H=1080,sc=W/1280,pi=Math.PI,TAU=2*pi,{sin,cos,exp,pow,sqrt,abs}=Math;
const canvas=createCanvas(W,H);let c=canvas.getContext('2d'),paper=createCanvas(W,H),p=paper.getContext('2d');
let seed=3912; function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const clamp=t=>Math.max(0,Math.min(1,t)), mix=(a,b,u)=>a+(b-a)*u, smooth=t=>t*t*(3-2*t),S=(a,b,t)=>smooth(clamp((t-a)/(b-a))),gauss=(x,s)=>exp(-x*x/(2*s*s));
const red='#ad3026',black='#2c2b29',papercol='#f7f1e4',ochre='#986125';
function rgb(a,b,t){let A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return 'rgb('+[16,8,0].map(i=>Math.round(mix(A>>i&255,B>>i&255,t))).join(',')+')'}
function alp(a,fn){if(a<=0)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore()}
function glow(x,y,r,col,a,ratio=1,angle=0){if(a<=0)return;c.save();c.translate(x,y);c.rotate(angle);c.scale(1,ratio);let g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.globalAlpha*=a;c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()}
function line(pts,col,w=2,a=1){if(pts.length<2||a<=0)return;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.strokeStyle=col;c.lineWidth=w;let save=c.globalAlpha;c.globalAlpha*=a;c.stroke();c.globalAlpha=save}
function samples(n,fn){return Array.from({length:n+1},(_,i)=>fn(i/n))}
function ink(pts,col,w,a=1){line(pts,col,w+1.9,a*.055);line(pts,col,w,a)}


/* Coordinates of the drawing never depend on the playhead. The pen uncovers a
   prefix of a measured path. The camera uses a separate coordinate system. */
const V=(()=>{
 function key(t,arr){
 if(t<=arr[0][0])return arr[0][1];
 if(t>=arr.at(-1)[0])return arr.at(-1)[1];
 let i=0;while(i<arr.length-2&&t>arr[i+1][0])i++;
 const d=j=>(arr[j+1][1]-arr[j][1])/(arr[j+1][0]-arr[j][0]);
 function at(j){if(j==0||j==arr.length-1)return 0;let a=d(j-1),b=d(j);return a*b>0?2*a*b/(a+b):0}
 let h=arr[i+1][0]-arr[i][0],u=(t-arr[i][0])/h;
 return mix(arr[i][1],arr[i+1][1],smooth(u))+h*u*(1-u)*((1-u)*at(i)-u*at(i+1));
 }
 function curve(start,...steps){
 let points=[start];
 for(let s of steps){
 let [x,y]=points.at(-1);
 if(s.length===2){points.push(s);continue}
 let [a,b,d,e,f,g]=s;
 const K=Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(d-a,e-b)+Math.hypot(f-d,g-e))/4)+5;
 for(let i=1;i<=K;i++){let u=i/K,v=1-u;points.push([v**3*x+3*v*v*u*a+3*v*u*u*d+u**3*f,v**3*y+3*v*v*u*b+3*v*u*u*e+u**3*g])}
 }
 return points;
 }
 function route(pts){
 let a=[pts[0]],l=[0],L=0;for(let i=1;i<pts.length;i++){
 let p=pts[i],h=a.at(-1),len=Math.hypot(p[0]-h[0],p[1]-h[1]);if(len<.00001)continue;
 a.push(p);L+=len;l.push(L)}
 function find(r){
 let t=clamp(r)*L,lo=0,high=a.length-1;
 while(high-lo>1){let m=(lo+high)>>1;if(l[m]<t)lo=m;else high=m}
 let s=(t-l[lo])/(l[high]-l[lo]||1);
 return [high,[mix(a[lo][0],a[high][0],s),mix(a[lo][1],a[high][1],s)]];
 }
 function pos(u){return find(u)[1]}
 function trail(u,lo=0){let [i,x]=find(lo),[k,y]=find(u);return [x,...a.slice(i,k),y]}
 return {pts:a,L,pos,trail}
 }
 function cam(x,y,z,atX=640,atY=360,angle=0){c.translate(atX,atY);c.rotate(angle);c.scale(z,z);c.translate(-x,-y)}
 function circle(x,y,r,f=1,a=0){return samples(198,u=>[x+r*cos(a+TAU*f*u),y+r*sin(a+TAU*f*u)])}
 return {key,curve,route,cam,circle};
})()

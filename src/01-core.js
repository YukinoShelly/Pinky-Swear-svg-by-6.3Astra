/* Warm xuan: all fibres are attached to the drawing plane. */
const tilePaper=createCanvas(1024,1024);
(()=>{
 const q=tilePaper.getContext('2d');let u=1905;
 const r=()=>((u=Math.imul(u,1664525)+1013904223>>>0)/4294967296);
 const img=q.createImageData(1024,1024),d=img.data;
 for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
  let a=x*TAU/1024,b=y*TAU/1024,j=(y*1024+x)*4;
  let n=11*(r()+r()-1)+1.38*cos(3*a+sin(2*b))+.7*sin(17*b+cos(7*a))+.56*sin(9*(a+b));
  d[j]=249+n;d[j+1]=244+n;d[j+2]=232+n*1.17;d[j+3]=255
 }
 q.putImageData(img,0,0);
 q.lineCap='round';
 for(let i=0;i<41060;i++){
  let x=1024*r(),y=1024*r(),a=r()*pi,l=1.2+14*r()**3;
  q.lineWidth=.35+.91*r();q.strokeStyle=i%3?'#89663414':'#fffdf6ad';
  q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+l*.47*cos(a+.23),y+l*.47*sin(a+.23),x+l*cos(a),y+l*sin(a));q.stroke()
 }
})();
const fibrePattern=c.createPattern(tilePaper,'repeat');
const edgeShade=c.createRadialGradient(947,482,456,947,500,1189);
edgeShade.addColorStop(0,'#dfd2ba00');edgeShade.addColorStop(1,'#c7ae895d');
function paperField(camera){
 const [cx,cy,z,ox,oy,angle,pitch]=camera;
 // Clear the fibre pattern's backing before each sample, even on a random seek.
 c.resetTransform();c.clearRect(0,0,W,H);c.globalAlpha=1;c.lineCap=c.lineJoin='round';
 c.save();c.scale(sc,sc);c.translate(ox,oy);c.rotate(angle);
 let px=(cx%614.4+614.4)%614.4,py=(cy%614.4+614.4)%614.4;
 c.scale(z*(1-.45*pitch),z);c.translate(-px,-py);c.scale(.6,.6);
 c.fillStyle=fibrePattern;
 let range=3300/Math.max(.02,z)/(1-.45*pitch);
 c.fillRect(-range,-range,range*2+1200,range*2+1200);c.restore();
 c.fillStyle=edgeShade;c.fillRect(0,0,W,H);c.scale(sc,sc)
}
function wrist(t,p,z,a=1){
 if(a<.001||!p)return;
 const [x,y]=p;

 alp(a,()=>{

 
 const anglePass=S(64.39,65.49,t)*(1-S(66.53,67.66,t));
 const turn=anglePass*(55-31*Math.min(1,2.15*(t-66.015)**2));
 const press=S(64.51,65.51,t)*(1-S(66.58,67.6,t));
 c.translate(x,y);c.rotate(((-31.2-turn-45*S(126.78,127.03,t)*(1-S(127.18,127.38,t))+2.8*sin(3.62*t)+2.0*sin(1.96*t+.4)+1.03*sin(7.7*t)))*pi/180);
 let k=(z<=1.8?1:mix(1,pow(z,-.28),S(1.8,2.5,z)))*(1+.26*S(11.7,12.5,t)*(1-S(17.41,18.5,t))); c.scale(z*k*42/58*(1-.67*press),z*k*3.3/5.08*(1-.44*press));
 glow(30,5,36,'#5d5246',.154,.115,.02);
 let matte=c.createLinearGradient(31,-5,31,5);matte.addColorStop(0,'#918f89');matte.addColorStop(.55,'#d8d5ce');matte.addColorStop(1,'#a39f96');
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(6,-.92,12,-2.1,19,-4.8);c.quadraticCurveTo(42,-5.08,58,-1.5);
 c.lineTo(58,1.5);c.quadraticCurveTo(42,5.05,19,4.8);c.quadraticCurveTo(9,1.45,0,0);c.fillStyle=matte;c.fill();
 c.strokeStyle='#665f5482';c.lineWidth=.54;c.stroke();
 line([[0,0],[17,0]],'#554d46',.93);dot(17.5,0,1.46,'#514f48');
 line([[3,-.72],[13,-2.19]],'#eee8da',.67);
 dot(0,0,1.17,red)
 })
}
const WX=3660, WAY=WX+5275, CUT=WAY+5000,BASE=-192;
const toneGold='#b17c30';
const fast=(t,a,b)=>clamp((t-a)/(b-a));
const paced=(t,a,b,amt=.46)=>mix(fast(t,a,b),S(a,b,t),amt);
const spline=(k,t)=>V.key(t,k);
const tr=(P,dx,dy=0)=>(x,y,z=0)=>P(x+dx,y+dy,z);
function station(ca){
 if(ca.river)return ca.river.project;
 let [x,y,z,ox,oy,angle,pitch]=ca,co=cos(angle),si=sin(angle),d=1-.45*pitch;
 return (X,Y,h=0)=>{
  let rx=X-x,ry=Y-y,D=z/Math.max(.065,1+rx*.00231*pitch-h*.0008);
  return [ox+D*(co*(d*rx+.42*h*pitch)-si*ry),oy+D*(si*(d*rx+.42*h*pitch)+co*ry)]
 }
}
const pScale=(P,x,y)=>{let [a,b]=P(x,y),[d,e]=P(x,y+1);return Math.hypot(d-a,e-b)};
function densify(pts,step=5.7){
 const out=[pts[0]];for(let j=1;j<pts.length;j++){
 let a=pts[j-1],b=pts[j],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/step));
 for(let i=1;i<=n;i++)out.push([mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)])
 }return out
}
const mapped=(P,pts)=>pts.map(v=>P(v[0],v[1]));
function stroke3(P,pts,col,width,a=1){
 if(pts.length<2||a<=0)return;
 line(mapped(P,pts),col,width,a)
}
function sizePath(pts,color,widths,alpha=1){
 if(pts.length<2)return;
 let h=[],l=[];
 for(let i=0;i<pts.length;i++){
  let [x,y]=pts[i],before=pts[Math.max(i-1,0)],after=pts[Math.min(i+1,pts.length-1)];
  let dx=after[0]-before[0],dy=after[1]-before[1],k=widths[i]*.5/Math.max(.0001,Math.hypot(dx,dy));
  h.push([x-k*dy,y+k*dx]);l.push([x+k*dy,y-k*dx]);
 }
 let ga=c.globalAlpha;c.globalAlpha=ga*alpha;
 c.beginPath();c.moveTo(...h[0]);for(let i=1;i<h.length;i++)c.lineTo(...h[i]);
 for(let i=l.length-1;i>=0;i--)c.lineTo(...l[i]);c.closePath();c.fillStyle=color;c.fill();c.globalAlpha=ga;
}
function metal(x,y,r){
 let g=c.createLinearGradient(x-r,y-r*.36,x+r,y+r*.42);
 for(let [k,col] of [[0,'#9e6d27'],[.18,'#dfa94b'],[.31,'#fff0b3'],[.428,'#b57d2c'],[.61,'#e8bd6a'],[.8,'#ffefae'],[1,'#a66b24']])g.addColorStop(k,col);
 return g
}
function aurum(pts,gradient,w,alpha=1){
 line(pts,'#9e6d27',w+1.13,alpha*.92);line(pts,gradient,w,alpha);line(pts.map(([x,y])=>[x,y-w*.19]),'#fff5c8',w*.20,.68*alpha)
}
function grainRings(P,x,y,time,num,r0,dr,period,z=1){
 for(let i=0;i<num;i++){
  let reveal=S(i*period,(i+1.86)*period,time);if(!reveal)continue;
  for(let j=0;j<2;j++){
   let f=j*pi+.24*i-.49;
   let pts=samples(137,q=>{
    let a=f+pi*reveal*q,rad=(r0+dr*i)*(1+.021*cos(3*a+.27*i)+.012*sin(5*a+.1*i)+.009*cos(7*a-.4*i)+.003*sin(16*a+i));
    return P(x+rad*cos(a),y+rad*.965*sin(a))
   });
   let tone=j?'#493d33':'#a7372a';
   const width=z*(1.92-i*.066);
   line(pts,tone,width*.85,.53-i*.027);
   sizePath(pts,tone,pts.map((_,k)=>width*(.78+.38*cos(k*.16+i)+.12*sin(k*.81))),.60-i*.032);
   for(let m of [15,61,88])line(pts.slice(m,m+25).map(([x,y],k)=>[x+1.3*z*cos(k*.04),y+1.23*z*sin(k*.08)]),tone,width*.42,.40)
  }
 }
}

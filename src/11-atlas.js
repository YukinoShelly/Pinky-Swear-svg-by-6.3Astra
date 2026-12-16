/* The panoramic sheet. In every island x and y are two perpendicular unit
   vectors of the same length. Only the empty transitions between artworks
   are bent by the cubic joins. Clock positions always advance clockwise. */
const Atlas=(()=>{
 const O=1080,H=3165,L=3820,hour=pi/6;
 function location(theta,h=0){return [O+(L-h)*sin(theta),L-(L-h)*cos(theta)]}
 function bend(x,y){return x<=O?[x,y]:location((x-O)/L,y)}
 const rigid=(x0,h,k,dy=0)=>{
   let a=h*hour,co=cos(a),si=sin(a),[u,v]=location(a,dy);
   return (x,y)=>[u+k*((x-x0)*co-y*si),v+k*((x-x0)*si+y*co)]
 };
 // x, hour, isotropic scale, extent on either side, inward shift.
 const rails=[
   [485,5+10/60,1.215,190,98],[1110,5.406,.49,0,62],
   [1830,5+40/60,1.20,150,89],[2280,5.84,.44,0,55],
   [3000,5.984,.48,0,63],[3500,6+10/60,1.14,140,114],
   [WX+930,6.54,.62,0,4],[WX+2080,6.922,.69,0,0],
   [WX+3050,7.219,.71,0,0],[WX+3740,7.434,.74,0,0],
   [WX+4600,7+50/60,1.48,340,0],[WAY,8.28,1.02,0,10],
   [WAY+941,8.79,1.21,0,0],[WAY+1430,9.185,1.45,0,18],
   [WAY+2430,9+50/60,.85,616,94],[WAY+3520,10.5,1.45,0,-58],
   [WAY+4120,10.951,1.19,0,0],[WAY+4770,11.5,1.74,96,113],
   [CUT+433,11.798,.91,0,0],[CUT+O,12,1,0,0]
 ].map(([x,h,k,r,d])=>({x,h,k,r,a:x-r,b:x+r,fn:rigid(x,h,k,d),u:k*cos(h*hour),v:k*sin(h*hour)}));
 function sheet(x,y){
   for(let i=0;i<rails.length;i++){
     let a=rails[i],b=rails[i+1];
     if(x<=a.b||!b)return a.fn(x,y);
     if(x>=b.a)continue;
     let [x0,y0]=a.fn(a.b,y),[x1,y1]=b.fn(b.a,y);
     let d=b.a-a.b,u=(x-a.b)/d,h=smooth(u),p=d*u*(1-u)*(1-u),q=-d*u*u*(1-u);
     return [mix(x0,x1,h)+p*a.u+q*b.u,mix(y0,y1,h)+p*a.v+q*b.v]
   }
 }
 const lastHour=4,theta1=lastHour*hour;
 const atTip=t=>thread.tip(Math.min(t,106.93));
 const closeFrac=t=>S(106.87,108.76,t);
 function radial(h,j){
   let f=clamp((h-1.49)/.477),sig=TAU*5.7*f;
   let wave=mix(Math.asin(sin(sig))*2/pi,sin(sig),S(.29,.67,f))*S(0,.11,f)*(1-S(.88,1,f));
   let base=j?mix(-214,-29,S(1.425,1.693,h)):mix(22,39,S(1.213,1.78,h));
   let a=TAU*(h-1.81)*1.46;
   let y=base+(j?0:wave*73)+(j?-1:1)*39*sin(a)*S(1.87,2.44,h)*(1-S(3.57,3.98,h));
   y+=j?0:-141*gauss(h-2.224,.051);
   return mix(y,j?-51:14.5,S(3.52,4,h))
 }
 function closure(t,j,u){
   let [x,y]=j?thread.mate.pos(0):[3206.36,16.26],start=(x-O)/L,theta=mix(start,theta1,u),h=theta/hour;
   let r=mix(y,radial(h,j),S(0,j?.13:.054,u));
   return location(theta,r)
 }
 function tailPoint(t){return bend(...atTip(t))}
 function flatten(P,z,poster=false,t=110){
  let w=poster?1.89:Math.max(z,.422),bw=poster?1.64:Math.max(.36,z),roll=t>=108.76?1:closeFrac(t);
  const adapt=fn=>(x,y)=>P(...fn(x,y));
  const p0=adapt(sheet),clock=(h,y=0)=>P(...location(h*hour,y));
  if(poster)paintKeepsake(P,1);
  const widthR=3.11*w,widthB=2.14*w;
  // The first hook closes the two ends of the same threads.
  const entry=(x,y)=>clock(4+x/(L*hour),y);
  const pair0=entwine(337,-18,1.16);
  const R=[...V.curve([0,14.5],[14,44,23,65,...pair0.R[0]]),...pair0.R.slice(1)];
  const B=pair0.B;
  for(let k of [0,1]){
   let pp=k?B:R,r=k?-47:19;
   let col=k?black:red,W=k?widthB:widthR;
   stroke3(entry,pp,col,W);
   let startp=k?pp.at(-1):pp.find(p=>p[0]>420);
   stroke3(entry,V.curve(startp,[startp[0]+40,startp[1]+36,1230,r-12,1610,r+18]),col,W);
   if(k&&poster)stroke3(entry,V.curve([0,-51],[76,-81,158,-150,...pair0.local(37,-106)]),col,W);
   let start=entry(1610,r+18),end=p0(485,0);
   let u=entry(1770,r+25),v=p0(k?275:262,0);
   line(V.curve(start,[...u,...v,...end]),col,W)
  }
  // Upright calligraphy on the inside of the clockwise arc.
  for(let i=0;i<4;i++){
   let h=4.384+i*.157,[x,y]=clock(h,241);
   let [a,b]=clock(h,242);
   let sz=Math.hypot(x-a,y-b);
   c.save();c.translate(x,y);c.scale(sz,sz);
   c.textAlign='center';c.textBaseline='middle';
   c.font='245px atlasHand';c.fillStyle=i>=2?black:red;
   c.fillText('勾指起誓'[i],0,1);
   c.restore()
  }
  for(let i=0;i<2;i++){
   let h=4.46+i*.317,[x,y]=clock(h,77),[a,b]=clock(h,78),sz=Math.hypot(x-a,y-b);
   c.save();c.translate(x,y);c.scale(sz,sz);c.rotate((h-6)*hour);
   c.textAlign='center';c.textBaseline='middle';
   c.font=i?'italic 72px Georgia':'67px kaix';c.fillStyle=i?'#963626':black;c.fillText(i?'hanser':'演  唱',0,0);c.restore()
  }
  // A single inked loop with its little hook, followed by the warm day,
  // the gift and one circular ladle among the other pools.
  dayPaint(44.5,p0,true);
  stroke3(p0,V.circle(485,-162,162),black,2.14*w);
  stroke3(p0,V.curve([485,0],[671,0,901,59,1063,-14],
    [1322,-131,1414,-234,1587,-165],[1711,-112,1733,105,1970,81],
    [2176,65,2213,138,2495,109],[2768,57,3056,177,3240,0],[3342,-99,3404,-192,3500,-192]),black,widthB,.91);
  for(let r of [78,102,134])stroke3(p0,V.circle(3500,-192,r),'#728b86',w*1.17,.66);
  dot(...p0(3500,-192),2.29*w,black);
  const pair=(x,y)=>p0(WX+x,y-192*(1-S(0,1406,x)));
  // All seven tree rings share the first pair's exact orthogonal frame.
  duo.draw(61.55,pair,bw*1.34,true);
  const wp=(x,y)=>p0(WAY+x,y);
  wayPaint(96,wp,true);
  stroke3(wp,V.curve([3030,-703],[3176,-741,3120,90,3319,98],
    [3474,104,3569,153,3655,126],[3886,5,3968,-235,4110,-147],
    [4302,-22,4434,65,4725,29],[4837,15,4940,-44,5000,-66]),black,widthB,.91);
  // Keep the last turn and second clasp in precisely the same coordinates
  // used by the close camera. The meander has its own compact square frame.
  let fret=rigid(2358,.607,.714,24);
  function seam(x,y){
   if(x<=O)return p0(CUT+x,y);
   if(x<=1650||x>=2840)return P(...bend(x,y));
   let k=S(1650,1900,x)*(1-S(2797,2840,x)),a=bend(x,y),b=fret(x,y);
   return P(mix(a[0],b[0],k),mix(a[1],b[1],k))
  }
  thread.paint(t,seam,w,true);
  stroke3(seam,V.curve([0,-66],[236,-136,421,thread.h(494)-8,494,thread.h(494)]),black,widthB,.92);
  stroke3(seam,samples(287,u=>{let x=mix(494,1888,u);return [x,thread.h(x)]}),black,widthB);
  // Until the final journey the fourth quadrant is untouched paper.
  if(!poster)return;
  for(let j of [1,0]){
   let end=j?1:roll;if(end<=0)continue;
   let pts=samples(Math.ceil(1296*end),u=>P(...closure(t,j,end*u)));
   line(pts,j?black:red,j?widthB:widthR)
  }
  // The underside carries the open feather, the second pair of rings, and
  // its quieter widening circles. The two paths continue under each one.
  let h0=2.25,leafScale=1.32,base=second.baseline(1940);
  let leaf=rigid(1940,h0-490*leafScale/(L*hour),leafScale,radial(h0-490*leafScale/(L*hour),1)-base*leafScale);
  second.leafDraw(adapt(leaf),bw,122.12);
  let center=3745,h1=3+5/60,base2=second.baseline(center);
  let frame=rigid(center,h1,1.91,18-(base2-47)*1.91);
  let fp=adapt(frame);
  const outerRadius=174;
  for(let j=0;j<6;j++){
   let r=outerRadius+19*j;
   for(let i of [0,1]){
    let a=.26*j+i*pi;
    stroke3(fp,samples(96,u=>[center+r*cos(a+u*pi),base2-46+r*sin(a+u*pi)]),i?'#534439':'#a7372a',w*(1.42-.095*j),.71-j*.058)
   }
  }
  second.interlock(125.95,fp,bw*1.65,true)
 }
 return {flatten,bend,O,H,L,location,tailPoint}
})();
function study(folder){
 // A print uses the same fibres as the moving sheet at the native resolution.
 const old=c,n=4000,img=createCanvas(n,n);
 c=img.getContext('2d');c.lineCap=c.lineJoin='round';
 try{
   c.fillStyle='#f9f4e7';c.fillRect(0,0,n,n);
   c.fillStyle=c.createPattern(tilePaper,'repeat');c.fillRect(0,0,n,n);
   let g=c.createRadialGradient(n*.507,n*.49,n*.25,n*.5,n*.5,n*.78);
   g.addColorStop(0,'#c9a87f00');g.addColorStop(1,'#c9a87f46');c.fillStyle=g;c.fillRect(0,0,n,n);
   let z=n/(Atlas.L*2.57);
   c.save();c.translate(n*.502,n*.501);c.scale(z,z);c.translate(-Atlas.O,-Atlas.L);
   Atlas.flatten((x,y)=>[x,y],1,true);c.restore();
      c.save();
   c.translate(n*.502,n*.5);c.scale(n/4000,n/4000);
   {
     // The same two measured nib paths as in the film, now read at rest.
     const P=(x,y)=>[(x+1136.5)*1.43-63,(y+131)*1.43-119];
     titleInk.verm.draw(P,1,'#a52d25',1.72);
     titleInk.dark.draw(P,1,'#2a2f2e',1.72);
     c.save();c.translate(700,-66);c.rotate(-.045);
     let k=187;
     const random=()=>((k=(Math.imul(k,1664525)+1013904223)>>>0)/4294967296);
     c.fillStyle='#ae382a';c.beginPath();c.roundRect(-59,-59,118,118,8);c.fill();
     c.strokeStyle='#fff1d9';c.lineWidth=2.5;c.beginPath();c.roundRect(-52,-52,104,104,4);c.stroke();
     c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff1d9';c.font='47px kaix';
     for(let i=0;i<4;i++)c.fillText('勾指起誓'[i],i>1?-24:24,i%2?23:-24);
     for(let i=0;i<143;i++){
       const d=i%2?-1:1,x=random()*110-55,y=(54+5*random())*d;
       alp(random()*.91,()=>dot(i%3?x:y,i%3?y:x,.29+random()**2*1.61,'#f9f3e4'))
     }
     c.restore();
     // Two gold strokes echo the clasp and leave the names unobstructed.
     for(let j of [1,-1]){
        const hair=V.curve([-493,116],[-409,108,-284,117,-172,115],[-90,114,-89,117,-32,115],[-13,115,-16,97,2,97],[25,97,19,124,5,124]);
        sizePath(hair.map(([x,y])=>[j*x,115+j*(y-115)]),'#a77735',hair.map((_,i)=>.35+2.24*S(0,.37,i/hair.length)),.83);
        dot(404*j,113*j*.025+115,3.65,'#b48643')
     }
     c.textBaseline='middle';c.textAlign='center';
     for(let [x,role,name,d] of [[-475,'词曲','ilem',75],[-133,'演唱','hanser',110],[323,'绘制','6.3Astra Ultra',191]]){
       c.fillStyle='#66513b';c.font='46px song';
       c.fillText(role[0],x-d-19,226);c.fillText(role[1],x-d+34,226);
       c.fillStyle='#2b3433';c.font=(role==='绘制'?'italic 51px Georgia':'italic 54px Georgia');
       c.fillText(name,x+60,226)
     }
   }
   c.restore();

 }finally{c=old}
 fs.mkdirSync(folder,{recursive:true});
 fs.writeFileSync(path.join(folder,'勾指起誓_环形长卷.png'),img.toBuffer('image/png'))
}

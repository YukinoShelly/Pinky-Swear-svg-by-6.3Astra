/* The arc of the globe meets the page. The mimosa is measured from its
   unclosed lower leaflet, so that contact ends at the feather, not the stem. */
const second=(()=>{
 const {curve,route,key}=V;
 function baseline(x){
  if(x<=1281)return 455+(x-650)**2/4600;
  if(x<2000){let q=(x-1281)/719;return 455+mix(631**2/4600,baseline(2000)-455,smooth(q))+197*q*(1-q)**2-44*q*q*(1-q)}
  return 455+28*(1-cos((x-1740)*TAU/2360))
 }
 const branch=route(curve([1940,baseline(1940)],[2150,438,2484,124,2835,114]));
 const leaves=Array.from({length:12},(_,i)=>{
  let f=.124+i*.0767,p=branch.pos(f),q=branch.pos(f+.01),ang=Math.atan2(q[1]-p[1],q[0]-p[0]);
  return [...p,ang,40+10*sin(i*.21+.25),f]
 });
 const [px,py,a,len]=leaves[4],lAngle=a+65*pi/180;
 const apex=[px+len*cos(lAngle),py+len*sin(lAngle)];
 const beat=x=>{
  let u=clamp((x-895)/964),k=TAU*(5.94*u),v=mix(2/pi*Math.asin(sin(k)),sin(k),S(.302,.455,u));
  return 10+17*(1-S(0,810,x))+(33+13*S(.014,.25,u))*S(0,.056,u)*(1-S(.896,1,u))*v
 };
 const at=x=>[x,baseline(x)+beat(x)];
 const reach=route(curve(at(1859),[2083,baseline(1953)+12,apex[0]-128,baseline(apex[0])-2,apex[0]-88,apex[1]+121],[apex[0]-51,apex[1]+84,apex[0]-29,apex[1]+32,...apex]));
 const radius=98,d=radius*.575,anchor=3745;
 const west=anchor-d,east=anchor+d;
 const release=route(curve(apex,[apex[0]+51,apex[1]+99,apex[0]+111,baseline(apex[0])+4,apex[0]+213,baseline(apex[0]+213)+10],[2938,492,3350,492,west,baseline(west)+10]));
 const border=4286,stop=[4810,97];

 const ages=[173,187,203,220,238,257,282];
 function band(i,a,offset=0){
   let r=ages[i]*(1+.009*sin(4*a+i*.17)+.005*sin(8*a+i*.37)+.003*sin(16*a-i*.74))+offset;
   return [stop[0]+r*cos(a),stop[1]+r*sin(a)]
 }
 const rise=[0,1].map(j=>route(curve([border,baseline(border)+(j?0:10)],
    [4526-24*j,baseline(border)+26-10*j,4637-15*j,351-34*j,...band(0,pi)])));
 const progress=(t,j)=>paced(t,126.29-.2*j,127.15,.55);
 const arc=(t,i)=>S(127.15+i*.183,127.69+i*.192,t);
 function s(t){return key(t,[[115.15,-167],[115.71,-2],[116.82,529],[117.72,895],[118.92,1280],[120.94,1859]])}
 function x(t){return key(t,[[124.75,west],[125.4,3861],[125.86,4052],[126.29,border]])}
 const reachAt=t=>paced(t,120.94,122.30,.37);
 const releaseAt=t=>key(t,[[122.30,0],[122.67,.157],[123.06,.444],[123.36,.805],[123.55,1]]);
 function tip(t){
  if(t<120.94)return at(s(t));
  if(t<122.30)return reach.pos(reachAt(t));
  if(t<123.55)return release.pos(releaseAt(t));
  if(t<124.75)return ringPoint(0,S(123.55,124.75,t),0);
  if(t<126.29)return at(x(t));

  if(t<127.15)return rise[0].pos(progress(t,0));
  return band(0,pi*(1+arc(t,0)))
 }
 // One carriage carries both tilted planes and the glints between them.
 function carrier(t){
   const f=S(125.45,126.25,t),land=S(126.21,127.07,t);
   let railX=t<126.29?x(t):rise[0].pos(progress(t,0))[0];
   const cx=mix(anchor,railX-41*f,f);
   const cy=mix(baseline(anchor)-86,baseline(railX)-112,f);
   const ahead=24*sin(land*pi)-111*S(126.24,126.64,t)*(1-S(126.70,127.01,t));
   return [mix(cx,stop[0],land)+ahead,mix(cy,stop[1],land)-49*sin(land*pi),land]
 }
 function frame(j,f,t=0){
  const X=j?east:west,b=baseline(X)+(j?0:10),[cx,cy,land]=carrier(t);
  const wave=sin(pi*clamp((t-125.45)/1.86)),k=wave*sin(4.6*(t-125.45));
  const a=(j?-.048:.314)*f*(1-land)+(j?-.12:.13)*land+.169*k;
  const e=mix(mix(1,j?.356:.398,f),j?.775:.827,land)+(j?-.08:.061)*k;
  const r=radius*Math.hypot(sin(a),e*cos(a));
  const attach=S(125.45,126.29,t);
  const y=mix(b-r-43*f,cy+(j?-1:1)*(6+7.5*k),attach);
  return [cx+(j?d:-d)+5*k,y,a,e]
 }
 function ringPoint(j,u,f,t=0){
  const [x,y,a,e]=frame(j,f,t),theta=pi/2+(j?1:-1)*TAU*u;
  const X=radius*cos(theta),Y=radius*e*sin(theta);
  return [x+cos(a)*X-sin(a)*Y,y+sin(a)*X+cos(a)*Y]
 }
 function interlock(t,P,z,map=false){
  const q=map?1:S(123.55,124.75,t),gold=map?1:S(124.78,125.28,t),f=map?1:S(124.88,125.75,t);
  if(q<=0)return;
  if(map)t=0;
  const [cx,cy,land]=carrier(t),base=baseline(cx);
  const pathAt=(j,u)=>P(...ringPoint(j,u,f,t));
  const gs=[0,1].map(j=>{let [x,y]=frame(j,f,t);return metal(...P(x+21*sin(t*4+j),y),radius*1.03*z)});
  if(!map&&gold>0){
   glow(...P(cx,cy),238*z,'#f4be68',.243*gold,.743-.182*f+.24*land);
   for(let j=0;j<2;j++){
    let [x0,y0]=frame(j,f,t);
    glow(...P(x0,y0),radius*1.37*z,'#ffdd8c',.109*gold,.89-.47*f+.41*land);
    if(!f)continue;
    const sh=f*(1-S(126.21,126.59,t));
    if(sh>0){
     let shadow=samples(146,w=>{
      let a=TAU*w,v=radius*cos(a);
      return P(x0+v+16,base+20-8*j+sin(a)*15+v*(j?-.107:.112))
     });
     glow(...P(x0+16,base+19-8*j),138*z,'#9c6f3a',.131*sh,.187);
     for(let [w,alpha] of [[19,.027],[13,.041],[8.7,.058],[5.4,.06],[3.2,.045]])line(shadow,'#885b2e',w*z,alpha*sh);
    }
   }
   for(let i=0;i<47;i++){
    const birth=125.26+i*.047,k=clamp((t-birth)/.77);
    if(!k||k===1)continue;
    let [x,y]=ringPoint(i%2,.5+.5*sin(i*9.23),1,birth);
    let [X,Y]=P(x-51*k+26*sin(i*23)*k,y+(33+37*sin(i*3.2))*k+25*k*k);
    let size=(1.34+.61*cos(6.17*i))*sin(k*pi)*z;
    glow(X,Y,size*5,'#ffdc8f',.43);
    dot(X,Y,size*.8,i%3?'#d8a14b':'#fff3cb')
   }
  }
  function rim(j,pts){
   if(gold<1)line(pts,j?black:red,(j?2.53:3.08)*z);
   if(gold>0)alp(gold,()=>{
    if(!map)line(pts.map(([x,y])=>[x,y+1.09*z]),'#996226',6.24*z,.86);
    line(pts,'#926126',6.04*z);line(pts,gs[j],4.93*z);
    line(pts.map(([x,y])=>[x,y-.98*z]),'#fff0bc',1.12*z,.81)
   })
  }
  for(let j of [0,1])rim(j,samples(244,u=>pathAt(j,q*u)));
  // Solve for the upper crossing of the actual projected moving ellipses.
  // Draw just this local bridge over the other rim. No inter-frame guessing.
  const [bx,by,ba,be]=frame(1,f,t);
  function conic(u){
    let [x,y]=ringPoint(0,u,f,t),X=x-bx,Y=y-by;
    return Math.hypot(X*cos(ba)+Y*sin(ba),(Y*cos(ba)-X*sin(ba))/be)-radius
  }
  let lo=.22,hi=.61;
  for(let i=0;i<20;i++){let u=(lo+hi)*.5;if(conic(u)>0)hi=u;else lo=u}
  let z0=lo-.038,z1=Math.min(q,lo+.038);
  if(z1>z0){
    let bridge=samples(36,k=>pathAt(0,mix(z0,z1,k)));
    c.save();c.beginPath();c.arc(...pathAt(0,lo),z*12,0,TAU);c.clip();line(bridge,papercol,z*(7.15+gold*3.06),.95);
    rim(0,bridge);c.restore()
  }
 }

 function annuli(t,P,z){
  for(let i=0;i<7;i++){
   const u=arc(t,i);if(u<=0)continue;
   const phase=pi+.32*i;
   for(let j=0;j<2;j++){
     const angle=k=>phase+pi*u*k*(j?-1:1),color=j?'#423830':'#a7372a';
     const stroke=d=>samples(179,k=>P(...band(i,angle(k),d)));
     const path=stroke(0),w=z*(2.37-i*.093);
     line(path,color,w*.82,.65-.031*i);
     sizePath(path,color,path.map((_,k)=>w*(.79+.35*cos(k*.162*u+i)+.22*sin(k*.46*u+2*i))),.78-.036*i);
     const foil=stroke(i%2===0?4.9:-3.8);
     line(foil,metal(...P(...stop),264*z),z*.99,.85-i*.05);
     const ink=stroke(-1.65);
     for(let k of [22,78,131])line(ink.slice(k,k+31),color,z*.65,.38);
     if(u<1){const end=path.at(-1);glow(...end,16*z,'#f9d397',.38*sin(u*pi))}
   }
  }
 }
 function leafDraw(P,z,t){
  const q=S(120.49,121.76,t);
  if(!q)return;
  let stem=branch.trail(q);
  sizePath(mapped(P,stem),black,stem.map((_,i)=>z*mix(2.76,.73,i/(stem.length-1))));
  for(let i=0;i<12;i++){
   const [x,y,a,d,f]=leaves[i],growth=S(f-.048,f+.028,q);
   if(growth<.001)continue;
   const wait=122.303+(i<4?(4-i)*.059:(i-4)*.076);
   const closed=S(wait,wait+.238,t);
   for(let side of [1,-1]){
    let angle=a+side*((65+(i===4?0:4*sin(2*i)))*(1-closed)+6.97*closed)*pi/180;
    let L=d*growth,R=(8.01+1.43*cos(i*.53))*growth*(1-.516*closed);
    const toPage=(u,v)=>P(x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle));
    let stemStart=toPage(0,0),stemEnd=toPage(.235*L,0),tip=toPage(L,0);
    line([stemStart,stemEnd],'#4d4b3a',1.32*z*growth,.96);
    let wash=c.createLinearGradient(...stemEnd,...tip);
    wash.addColorStop(0,'#4f4d3e');wash.addColorStop(.31,side>0?'#313229':'#2a302a');wash.addColorStop(.79,'#45493c');wash.addColorStop(1,'#78745b');
    c.fillStyle=wash;c.beginPath();c.moveTo(...toPage(.17*L,0));
    c.bezierCurveTo(...toPage(.38*L,-1.11*R),...toPage(.949*L,-1.43*R),...tip);
    c.bezierCurveTo(...toPage(.951*L,1.27*R),...toPage(.455*L,.98*R),...toPage(.17*L,0));
    c.fill();
    line([stemEnd,toPage(.57*L,-.026*R),toPage(.884*L,-.096*R)],'#cabd94',z*.78*growth,.58*(1-.5*closed))
   }
  }
 }
 function draw(t,P,z){
  let b=t<123.55?key(t,[[115,1790],[119,2330],[121.86,2750],[122.75,3000],[123.55,east]]):key(t,[[124.75,east],[125.47,3962],[126.09,border]]);
  const basePath=[];for(let i=-1170;i<b;i+=4)basePath.push([i,baseline(i)]);basePath.push([b,baseline(b)]);
  stroke3(P,basePath,black,2.1*z);
  if(t>115.15){
   let cut=s(t),end=at(cut),p=[];for(let x=-170;x<cut;x+=2)p.push(at(x));
   stroke3(P,[...p,end],red,3.1*z);
  }
  leafDraw(P,z,t);
  if(t>=120.94)stroke3(P,reach.trail(reachAt(t)),red,3.1*z);
  if(t>=122.30)stroke3(P,release.trail(releaseAt(t)),red,3.1*z);
  if(t>=124.75)stroke3(P,samples(256,u=>at(mix(west,x(t),u))),red,3.1*z);

  if(t>126.09){
   for(let j of [1,0]){
    let f=progress(t,j);
    if(f>0)stroke3(P,rise[j].trail(f),j?black:red,z*(j?2.1:3.1))
   }
  }
  if(t>=127.15)annuli(t,P,z);
  if(t>=123.55)interlock(t,P,z)
 }
 return {draw,tip,leaves,apex,interlock,rise,leafDraw,baseline}
})();

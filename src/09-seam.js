const thread=(()=>{
 const {curve,route}=V;
 const h=x=>.103*(x-1100)+19-Math.max(0,x-1080)**2/7640;
 const part=route(curve([0,0],[157,0,294,-28,522,-84],[739,-134,916,-121,1084,-2]));
 // The in-and-out passes are separately measured along one continuous silk.
 const pin=[part.pos(1)],passes=[];
 function sew(pt,dx,dy,back=false){
  let [x,y]=pin.at(-1),[X,Y]=pt;
  let a=curve([x,y],[mix(x,X,.33)+dx,mix(y,Y,.33)+dy,mix(x,X,.67)+dx,mix(y,Y,.67)+dy,X,Y]);
  let r=route(a),s=passes.length?passes.at(-1).end:0;
  passes.push({r,s,end:s+r.L,back});pin.push(...a.slice(1))
 }
 for(let i=0;i<7;i++){
  let x=1084+i*54,y=x+18-i*3;
  if(i)sew([x,h(x)-19],6,3,true);
  sew([y,h(y)+21],-4.2+i*.67,1.35)
 }
 sew([1450,h(1450)+12],-1,2);
 sew([1464,h(1464)+29],-.62,1);
 sew([1487,h(1487)+9],.59,1);
 const dart=route(pin),end=pin.at(-1);
 let motion=curve(end,[1574,142,1631,162,1795,162],[1920,162]);
 for(let i=0;i<6;i++){
   let x=1920+146*i;
   for(let [dx,dy] of [[0,-106],[117,-106],[117,-22],[26,-22],[26,-81],[92,-81],[92,-47],[54,-47],[54,-59],[66,-59]])motion.push([x+dx,162+dy]);
   motion.push([x+66,94],[x+43,94],[x+43,126],[x+105,126],[x+105,69],[x+13,69],[x+13,153],[x+146,153],[x+146,162])
 }
 const chain=route(motion);
 const knot=entwine(3126,22,.82);
 const lock=route([...curve(motion.at(-1),[2833,162,2842,73,...knot.R[0]]),...knot.R.slice(1)]);
 const mate=route(knot.B.slice().reverse());
 let knots=[[95.55,0],[96.38,.355],[97.37,.775],[97.91,1]];
 let link=[[100.31,0],[101.04,.074],[101.52,.15],[103.85,1]];
 let join=[[103.85,0],[104.26,.246],[104.87,.658],[105.65,1]];
 function tip(t){return t<97.91?part.pos(spline(knots,t)):t<100.31?dart.pos(paced(t,97.91,100.31,.22)):t<103.85?chain.pos(spline(link,t)):lock.pos(spline(join,t))}
 function paint(t,P,z=1,atlas=false){
  if(!atlas&&t>95.6&&t<104.9){
   let a=P(1100,h(1100)),b=P(1400,h(1400)),tilt=Math.atan2(b[1]-a[1],b[0]-a[0]);
   let weight=S(95.6,97.4,t)*(1-S(99.92,101.94,t)),front=dart.pos(paced(t,97.91,100.31,.22));
   let m=P(...front),finish=S(97.91,98.12,t),release=S(100.1,100.82,t);
   // The same bend as the inked border, with warm and cool washes approaching
   // the seam under the current stitch. The sewn area immediately loses contrast.
   let boundary=samples(256,u=>{let x=mix(-350,2670,u);return P(x,h(x))});
   for(let upper of [true,false]){
    c.save();c.beginPath();for(let [x,y] of boundary)c.lineTo(x,y);
    c.lineTo(2700,upper?-1900:2500);c.lineTo(-2700,upper?-1900:2500);c.closePath();c.clip();
    let depth=upper?-544:470;
    let g=c.createLinearGradient(a[0],a[1],a[0]-depth*sin(tilt),a[1]+depth*cos(tilt));
    g.addColorStop(0,upper?'#dd9a63':'#727579');g.addColorStop(1,upper?'#f6daac00':'#b6ada100');
    c.fillStyle=g;alp(weight*(upper?.439:.303),()=>c.fillRect(0,0,1280,720));
    let blend=c.createLinearGradient(m[0]-103*z,m[1],m[0]+9*z,m[1]);
    blend.addColorStop(0,'#f4ebd9');blend.addColorStop(1,'#f4ebd900');
    alp(weight*finish*.79,()=>{c.fillStyle=blend;c.fillRect(0,0,1280,720)});
    c.restore()
   }
   if(finish>0&&release<1)glow(...m,74*z,'#f8d597',.21*finish*(1-release),.6,tilt)
  }
  let q=part.trail(spline(knots,t));
  stroke3(P,densify(q),red,3.1*z);
  if(!atlas){
    let f=samples(323,k=>{let x=mix(494,1990,k);return [x,h(x)]});
    sizePath(mapped(P,f),black,f.map(([u])=>2.24*z*(.11+.89*S(407,568,u)*(1-S(1861,2041,u)))))
  }
  if(t>97.91){
   let progress=dart.L*paced(t,97.91,100.31,.22);
   for(let pass of passes){
    if(progress<=pass.s)break;
    let {r,s,back}=pass,frac=clamp((progress-s)/r.L);
    let pts=r.trail(frac);
    stroke3(P,pts,red,z*(back?1.24:3.08),back?.349:1);
    if(!back&&!atlas){
     dot(...P(...pts[0]),1.81*z,'#8f3029');
     if(frac===1)dot(...P(...pts.at(-1)),1.81*z,'#8f3029')
    }
   }
  }
  if(t>100.31)stroke3(P,densify(chain.trail(spline(link,t))),red,z*2.82*(atlas?.61:1));
  if(t>103.43){
   let u=spline(join,t),v=spline([[103.43,0],[104.18,.31],[104.93,.758],[105.46,1]],t);
   brushHook(P,lock.trail(u),red,3.17*z,u,t-105.65,!atlas);brushHook(P,mate.trail(v),black,2.66*z,v,t-105.46,!atlas);
   if(!atlas)glow(...P(3091,22),136*z,'#f4be68',.191*gauss(t-105.81,.60))
  }
 }
 return {paint,tip,part,chain,dart,mate,lock,h}
})();

/* Both strokes are permanent ink. Y is independent of the lyric clock, which
   reveals an immutable prefix. The two circles stay flat on the same sheet. */
const duo=(()=>{
 const {route,curve}=V,rx=4600,R=82,dd=49;
 const front=[[44.5,0],[45.08,230],[46.3,784],[47.635,1350],[49.97,2250],[53.33,3460],[55.24,4325],[55.75,rx-dd]];
 const response=[[43.8,-160],[44.5,177],[46.2,1034],[47.62,1501],[48.68,1785],[49.97,2318],[53.33,3490],[55.24,4428],[55.75,rx+dd]];
 const exitTime=[[58.02,0],[58.99,.23],[59.92,.35],[60.94,.562],[61.55,1]];
 function posX(t,i){return spline(i?response:front,t)}
 function Y(x,i){
  if(x<=1350){
    let u=clamp(x/1350);
    return i?0:2.52+45.48*(1-u)**3*(1+3*u)
  }
  // After the first touch it takes a little over a second for the other hand
  // to answer. Both have time to complete their gestures before settling.
  const phase=TAU*(x-1350)/318;
  let warm=i?12*sin(phase-.27)*S(1760,1993,x):
    2.52*(1-S(1350,1391,x))-16.9*sin(phase)*S(1350,1368,x);
  if(x<=2190)return warm;
  let u=(x-2250)/1210;
  let arch=6-9*sin(pi*u)+2.2*sin(2.5*pi*u);
  let steady=arch-(i?12.7+9.85*cos(TAU*3.5*u):0);
  if(x<2351)return mix(warm,steady,S(2190,2351,x));
  if(x<=3460)return steady;
  // The first derivative of each blend is zero at both ends, preserving
  // the inclination of the supporting red line at x=3460.
  let v=(x-3460)/470;
  let swing=(i?1:-1)*(29.4+3.4*sin(pi*v))*sin(TAU*v);
  let braid=mix(steady,swing,S(3460,3526,x));
  return mix(braid,(i?-1:1)*R,S(4287,4501,x))
 }
 // Locate actual intersections rather than relying on equally spaced effects.
 let crossings=[];
 for(let x=1350;x<=4380;x+=2){
   let side=Y(x,0)-Y(x,1);
   if(side*(Y(x+2,0)-Y(x+2,1))>=0)continue;
   let a=x,b=x+2;
   for(let i=0;i<18;i++){let q=(a+b)*.5;if((Y(q,0)-Y(q,1))*side>0)a=q;else b=q}
   crossings.push((a+b)*.5)
 }
 function progress(t){return paced(t,55.75,57.35,.38)}
 function point(j,u){
  let a=(j?-1:1)*(pi/2-TAU*u);
  return [rx+(j?dd:-dd)+R*cos(a),R*sin(a)]
 }
 const tails=[0,1].map(i=>{
  let s=i?-1:1;
  return route(curve([rx-s*dd,s*R],[4812,s*R,4890,s*63,4996,s*33],[5118,s*6,5168,s*9,5275,s*9]))
 });
 function tip(t){
  if(t<55.75){let x=posX(t,0);return [x,Y(x,0)]}
  if(t<58.02)return point(0,progress(t));
  return tails[0].pos(spline(exitTime,t))
 }
 function pressure(x,j){
   if(j)return 2.1-.10*S(1065,1310,x)*(1-S(1350,1395,x));
   return 3.1-.11*S(1065,1310,x)*(1-S(1350,1395,x))+.35*S(2166,2347,x)*(1-S(3460,3552,x))
 }
 function draw(t,P,z=1,map=false){
  const f=posX(t,0),h=posX(t,1),q=progress(t);
  const gold=map?1:S(57.38,58.05,t);
  if(!map&&f>1350&&t<54){
   for(let x of crossings){
    if(x>2310||x>f)break;
    let [X,H]=P(x,Y(x,0)),a=S(x,x+56,f);
    if(X< -305*z||X>1280+305*z)continue;
    glow(X,H,239*z,'#eda068',.142*a,.52,.093*sin(x));
    glow(X,H,97*z,'#eda068',.155*a,.27)
   }
  }
  for(let j of [1,0]){
   let x=j?h:f,start=j?-160:0;if(x<=start)continue;
   let X=map?start:Math.max(start,Math.min(x-2325,3185));
   let a=[],ws=[];
   function mark(v){
     a.push(P(v,Y(v,j)));
     ws.push(z*pressure(v,j)*(j?mix(.28,1,Math.max(S(0,21,x-v),S(rx+dd-36,rx+dd,x))):1))
   }
   if(X===start)mark(start);
   for(let v=Math.floor(X/2)*2+2;v<x;v+=2)mark(v);
   mark(x);sizePath(a,j?black:red,ws)
  }
  // Let black come in front on alternate crossings. No gold on the braid.
  for(let i=1;i<crossings.length;i+=2){
   let x=crossings[i],b=Math.min(h,x+19);if(f<x-19||b<=x-19)continue;
   let bridge=samples(24,u=>{let v=mix(x-19,b,u);return P(v,Y(v,1))});
   line(bridge,black,2.1*z)
  }
  if(q<=0)return;
  if(!map&&gold>0){
   glow(...P(rx,0),242*z,'#f4be68',gold*.24,.793);
   for(let side of [-1,1]){
    const [a,b]=P(rx+side*dd,0);
    let radial=c.createRadialGradient(a,b,0,a,b,1.56*R*z);
    for(let [r,col] of [[0,'#f4be6800'],[.44,'#f4be6840'],[.642,'#f4be68ff'],[.8,'#f4be6856'],[1,'#f4be6800']])radial.addColorStop(r,col);
    alp(gold*.24,()=>{c.fillStyle=radial;c.fillRect(a-130*z,b-130*z,260*z,260*z)})
   }
  }
  // The outgoing silk and both complete rims share exactly the same tangent.
  for(let j of [1,0]){
   let u=spline(exitTime,t-.07*j*(1-S(60.3,61.2,t)));
   if(u>0)stroke3(P,tails[j].trail(u),j?black:red,z*(j?2.1:3.1))
  }
  function ring(j,start=0,end=1){
   let upto=Math.min(q,end);if(upto<=start)return;
   let points=samples(Math.max(16,Math.ceil(288*(upto-start))),u=>P(...point(j,mix(start,upto,u))));
   if(gold<1)line(points,j?black:red,(j?2.23:3.10)*z,1-gold*gold);
   if(gold>0){
    const [cx,cy]=P(rx+(j?dd:-dd),0);
    const g=metal(cx,cy,(R+.6)*z);
    alp(gold,()=>{
      line(points,'#966229',3.50*z);
      line(points,g,2.84*z);
      line(points.map(([x,y])=>[x,y-.49*z]),'#fff1bd',.63*z,.79)
    })
   }
  }
  ring(0);ring(1);
  const crossing=Math.asin(dd/R)/TAU;
  // Draw the forward rim last, with no white covering stroke. A short
  // brown reflection sits inside the back rim and never touches the paper.
  if(q>.5+crossing-.054){
    const back=.5+crossing;
    if(gold>0){
      for(let v of [-1,1]){
        let sample=samples(18,u=>P(...point(1,back+v*(.001+.014*u))));
        alp(gold*.55,()=>sizePath(sample,'#885123',sample.map((_,j)=>2.52*z*(1-j/18)**1.5)))
      }
    }
    ring(0,crossing-.017,crossing+.017)
  }
  if(t>58.8)grainRings(P,rx,0,t-58.8,7,166,26,.309,z)
 }
 return {draw,tip,Y,posX}
})();

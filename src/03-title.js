/* Two continuous pressure paths. Hairlines at turns are pen lifts with ink
   still touching the paper. Each knot is x, y and nib pressure. */
const titleInk=(()=>{
 const {curve,route}=V;
 function cursive(nodes){
  let pts=[],pressure=[],ds=[],L=0;
  for(let i=0;i<nodes.length-1;i++){
   let a=nodes[Math.max(0,i-1)],b=nodes[i],d=nodes[i+1],e=nodes[Math.min(nodes.length-1,i+2)];
   let m=Math.ceil(Math.hypot(d[0]-b[0],d[1]-b[1])/1.65)+4;
   for(let j=i?1:0;j<=m;j++){
    let t=j/m,f=1-t;
    let p=[0,1].map(k=>mix(b[k],d[k],smooth(t))+.29*(f*f*t*(d[k]-a[k])-f*t*t*(e[k]-b[k])));
    if(pts.length)L+=Math.hypot(p[0]-pts.at(-1)[0],p[1]-pts.at(-1)[1]);
    pts.push(p);pressure.push(mix(b[2],d[2],smooth(t)));ds.push(L)
   }
  }
  function index(q){let v=clamp(q)*L,i=1;while(i<ds.length-1&&ds[i]<v)i++;
   return [i,clamp((v-ds[i-1])/(ds[i]-ds[i-1]||1))]}
  function pt(q){let [i,u]=index(q);return pts[i].map((x,k)=>mix(pts[i-1][k],x,u))}
  function draw(P,u,col,z,live=false){
   if(u<=0)return;let [i,g]=index(u),v=pt(u);
   let a=mapped(P,[...pts.slice(0,i),v]),width=[...pressure.slice(0,i),mix(pressure[i-1],pressure[i],g)].map(w=>z*Math.max(.68,w));
   if(live){
     // Paint short overlapping runs at a time. Filling a self-intersecting
     // ribbon as one polygon would cut holes at retraced strokes.
     let r=width.map((w,i)=>z*( .56+.591*w/z+.048*sin(.06*i)));
     for(let j=0;j<a.length-1;j+=12)sizePath(a.slice(j,j+13),col,r.slice(j,j+13));
     for(let j=0;j<a.length;j+=12)dot(...a[j],r[j]*.49,col);
     dot(...a.at(-1),r.at(-1)*.49,col);
     return
   }
   // Each sweep has a wet core and two dry brush edges.
   width=width.map((w,k)=>w*(.99+.049*sin(.061*k)+.017*cos(k*.08)));
   sizePath(a,col,width);
   sizePath(a.map(([x,y],i)=>[x+width[i]*.29,y+width[i]*.31]),col,width.map((w,i)=>w*(.56+.21*sin(.282*i))),.54);
   sizePath(a.map(([x,y],i)=>[x-width[i]*.43,y-width[i]*.42]),col,width.map((w,i)=>w*(.21+.13*cos(.193*i))),.40);
  }
  return {draw,pt,pts}
 }
 function move(x,y,pts){return pts.map(([a,b,p])=>[a+x,b+y,p])}
 // Each character includes its own return strokes. Retrace a short
 // section of ink to change direction instead of jumping across a counter.
 const verm=cursive([
   ...move(-1570,-233,[
    [-37,112,3.1],[-5,89,3.2],[22,61,4.4],[52,12,6],[57,5,6.9],[59,8,5.4],[48,29,2.1],[37,47,2.7],
    [58,47,4.2],[111,38,5.1],[162,30,6.4],[172,34,8.5],[171,55,6.9],[160,121,6.2],[147,161,7.6],
    [134,181,9.1],[126,178,6.9],[105,154,1.2],[121,170,1.2],[132,181,1.3],[145,165,1.3],
    [160,121,1.5],[171,55,1.52],[172,34,1.58],[162,30,1.81],[119,37,1.72],
    [100,46,.79],[88,70,1.6],[88,77,7.5],[66,111,5.3],[46,131,6.1],[58,132,5.5],[113,117,3.1],
    [111,110,1.5],[99,97,1.3],[103,97,4.3],[121,115,6.2],[130,134,7.6],[134,133,2.1],
    [162,92,.88],[197,66,1.07]
   ]),
   ...move(-1341,-235,[
    [-1,57,2.1],[10,58,5.2],[64,43,5.5],[76,41,2.6],[61,45,1.1],[45,45,.91],[43,31,.87],[39,5,2.6],
    [44,13,7.5],[43,66,6.7],[42,149,6.6],[39,178,8.9],[34,184,6.7],[13,165,1.8],[14,166,.85],
    [24,168,1.1],[29,156,.82],[25,132,.79],[11,119,2.7],[5,118,4.9],[18,113,6.7],[73,76,3.3],
    [100,61,.94],[132,40,.89],[156,14,3.9],[159,17,7.3],[132,34,5.6],[96,44,3.7],[93,35,1.1],
    [90,8,2.6],[94,14,6.4],[93,57,6.8],[99,70,6.7],[124,73,4.4],[163,69,5.7],[175,63,6.8],
    [173,40,2.2],[173,48,1],[170,65,.7],[152,75,.7],[108,83,.7],[87,91,3.2],
    [92,104,6.5],[90,178,6.2],[88,184,3.6],[89,146,1.62],[92,105,1.65],
    [93,98,4.3],[151,88,5.6],[163,92,7.9],[163,119,6.3],[160,169,6.7],[157,179,7.6],
    [149,173,4.8],[93,176,4.4],[90,168,2.3],[93,137,3.8],[130,132,4.7],[152,130,2.7],
    [157,145,1.2],[160,164,1.4],[174,186,2.1],[205,202,2.6]
   ])
 ]);
 const dark=cursive([
   ...move(-1095,-234,[
    [-30,209,2.52],[-8,187,2.24],[12,161,3.6],[28,121,6.1],[30,97,6.2],[32,109,2],[22,143,2.2],
    [4,174,2.1],[20,151,1.32],[30,133,3.6],[43,134,4.3],[56,138,5],[56,114,5.7],
    [75,108,4.1],[94,105,4.4],[89,103,2.3],[61,111,1.34],[55,106,2.8],[54,75,6.7],
    [54,27,6.8],[52,5,3.5],[56,12,6.5],[54,42,2.32],[43,47,1.8],[15,52,3],[9,51,3.3],[21,53,5.2],
    [76,42,4.8],[90,39,5.2],[81,39,2.3],[51,46,2.1],[53,68,1.82],[46,77,1.2],
    [8,84,2.9],[15,84,4.6],[64,75,4.2],[98,67,4.6],[83,68,1.2],[58,75,1.8],[55,93,2.1],
    [55,127,3.6],[59,141,4],[92,154,5.2],[146,163,7.7],[195,157,2.6],[178,150,.83],[175,132,.81],
    [176,98,1.38],[177,116,7.2],[165,126,6.48],[133,129,5.7],[114,126,6.2],[108,113,7.51],
    [108,74,6.21],[111,80,3.22],[156,73,4.98],[161,77,6.6],[167,30,7.3],
    [160,25,7.25],[113,33,5.75],[109,34,2.16],[155,26,1.4],
    [168,30,1.27],[180,43,.82],[193,47,1.05],[211,44,1.57]
   ]),
   ...move(-862,-237,[
    [-2,37,1.8],[12,34,4.3],[74,21,4.9],[70,20,1.31],[46,25,1.36],[41,2,3.3],
    [45,11,6.5],[44,66,6.06],[38,75,6.1],[22,64,1.21],[10,60,2.5],[22,56,4.8],[79,33,2.1],
    [108,22,1.04],[148,10,1.7],[159,4,5.8],[145,11,6.4],[104,20,4.6],[100,27,5.9],[97,50,6.2],
    [82,72,2.2],[91,62,1.8],[100,45,4.7],[166,32,5.5],[179,33,2.1],[146,39,1.3],
    [142,43,5.98],[139,73,6],[137,76,2.3],[124,75,.88],[94,70,.83],[85,68,2.6],[96,83,6.4],
    [94,87,1.9],[74,91,1.24],[18,96,2.3],[9,95,3.5],[31,95,4.3],[159,86,4.9],[184,87,3.4],
    [143,88,1.36],[71,94,.8],[49,98,.75],[44,109,1.39],[53,113,3.7],[116,108,4.8],[138,107,3.7],
    [90,110,1.23],[57,114,.85],[47,128,1.4],[60,130,4.4],[126,126,4.56],[140,126,3.1],
    [109,127,.81],[61,132,.77],[46,145,3.66],[48,182,6.72],[48,186,4],[49,153,1.7],
    [59,149,4.5],[134,143,4.38],[146,146,7.4],[141,182,6.9],[136,178,4.8],[54,182,4.95],
    [102,179,2.04],[175,180,2.43],[196,178,2.9]
   ])
 ]);
const {R:hookR,B:hookB}=entwine(-2350,-190);
 const approach=curve([-4930,-121],[-4728,-175,-4550,35,-4260,-46],[-3847,-156,-3912,-374,-3445,-151],
  [-3094,13,-2998,36,-2794,-67],[-2721,-104,-2698,-128,...hookR[0]]);
 const R=route([...approach,...hookR.slice(1)]);
 // The black line approaches from the right underneath the lettering.
 const baseline=curve(hookB.at(-1),[-1897,-249,-1857,35,-1612,35],[-1477,35,-1256,35,-1202,35],[-1155,35,-1148,-13,...dark.pt(0)]);
 const B=route([...baseline.slice(1).reverse(),...hookB.slice().reverse()]);
 const near=route(approach).L,far=route(baseline).L;
 const air=route(curve(hookR.at(-1),[-2310,-162,-2286,-250,-2200,-208]));
 const outStroke=route(curve(air.pos(1),[-2050,-135,-1816,-18,...verm.pt(0)]));
 const touchDown=11.87;
 const redOut={pos(u){return u<.24?air.pos(u/.24):outStroke.pos((u-.24)/.76)}};
 const rx=[[0,0],[1.25,55],[2.6,315],[4.31,970],[6.24,1700],[7.71,2080],[9.07,near],[9.74,near+249],[10.33,R.L-178],[10.89,R.L]];
 const bx=[[5.41,0],[6.61,far-44],[7.53,far+53],[8.65,far+149],[9.37,far+239],[10.06,B.L-195],[10.71,B.L]];
 const leave=t=>spline([[11.55,0],[touchDown,.24],[12.21,.785],[12.42,1]],t);
 function drawPair(t,P,z){
  const v=clamp(spline(bx,t)/B.L),u=clamp(spline(rx,t)/R.L);
  if(v>0){
   // When the camera reaches the shoulder of the black stroke, its free
   // end is already travelling towards 起. Only that end advances.
   const tail=t<10.9?0:.438*(1-S(11.55,12.53,t));
   const pts=B.trail(v,tail);
   brushHook(P,pts,black,2.66*z,v,t-10.7)
  }
  if(u>0){
   const pts=R.trail(u);
   const start=pts.findIndex(p=>p[0]>-2714);
   if(start>1){
    let track=mapped(P,pts.slice(0,start+1));
    sizePath(track,red,track.map((_,i)=>3.17*z*(.23+.77*S(0,12,i))*(1+.04*sin(i*.048))));
    brushHook(P,pts.slice(start),red,3.17*z,u,t-10.89)
   }else{
    let track=mapped(P,pts);
    sizePath(track,red,track.map((_,i)=>3.17*z*(.23+.77*S(0,12,i))*(1+.04*sin(i*.048))))
   }
  }
  if(t>11.55){
    const q=leave(t),a=mapped(P,air.trail(clamp(q/.24)));
    if(a.length>1)sizePath(a,red,a.map((_,i)=>z*(3.12-1.32*S(0,11,i)+1.2*S(19,48,i))));
    if(q>.24)stroke3(P,outStroke.trail((q-.24)/.76),red,3.08*z)
  }
 }

 // Two independent paths. A single pen stays on the vermilion path.
 // Its partner moves freely from the black line into 起 and then 誓.
 const relay=route(curve(verm.pt(1),[-1101,-10,-1100,35,-1064,35],
   [-969,36,-766,36,-633,33],[-390,30,-300,0,-130,0],[309,0],[485,0]));
 const exit=route(curve(dark.pt(1),[-537,-106,-436,-194,-362,-175],[-214,-137,-259,0,-112,0],[485,0]));
 // Both lines enter the same tangent at the foot of the disk. Keep the
 // six-o'clock point exact and leave the water below it completely open.
 const circle=route(V.circle(485,-162,162,-1,pi/2));
 const strands=pilgrimLines();
 const follow=t=>spline([[17.26,0],[17.76,.163],[18.25,.332],[19.03,.372],[19.65,.657],[20.49,.848],[21.09,.951],[21.5,.987],[21.8,1]],t);
 // Small pauses at the turnaround of 勾 and at the base of 走. Each
 // returning hairline is present in the path, not a separate reveal mask.
 const write=t=>spline([[12.42,0],[13.01,.091],[13.51,.211],[14.14,.349],
                         [14.58,.422],[15.25,.576],[16.05,.774],[16.72,.918],[17.26,1]],t);
 const finish=t=>spline([[12.53,0],[13.24,.136],[14.03,.314],[14.58,.437],
                          [15.13,.553],[15.99,.746],[16.68,.905],[17.34,1]],t);
 function tip(t){
   if(t<11.55)return R.pos(spline(rx,t)/R.L);
   if(t<12.42)return redOut.pos(leave(t));
   if(t<17.26)return verm.pt(write(t));
   return relay.pos(follow(t))
 }
 function draw(t,P,z){
   if(t<20.7){
     strands(t,P,z);drawPair(t,P,z);
     if(t>12.42)verm.draw(P,write(t),red,z,true);
     if(t>12.53)dark.draw(P,finish(t),black,z,true);
     if(t>=12.35&&t<17.56){
       // Fresh ink brightens just beneath the moving nib, on the same path.
       const head=tip(t),q=S(12.35,12.58,t)*(1-S(17.36,17.56,t));
       const edge=samples(60,v=>P(...tip(t-.051+.051*v)));
       alp(q,()=>{
         sizePath(edge,'#e2ae57',edge.map((p,j)=>z*(.16+1.6*j/60)),.59);
         glow(...P(...head),12*z,'#edaf42',.42);
         dot(...P(...head),1.9*z,'#f2c67d')
       })
     }
     voiceName(P,z,t);
   }
   if(t>=17.26){
     let night=dayNight(t);
     if(t<21.8)stroke3(P,densify(exit.trail(S(18.79,20.14,t))),black,2.16*z);
     stroke3(P,densify(relay.trail(follow(t))),rgb(red,'#de6754',night),3.13*z);
     let u=S(20.14,21.61,t);
     if(u>0)stroke3(P,circle.trail(u),rgb(black,'#fff3db',night),2.15*z,1-S(27.1,29.3,t)*.68)
   }
 }
 return {draw,tip,verm,dark,R,B,relay,exit,circle,rx,bx,air,outStroke,write,finish}
})();

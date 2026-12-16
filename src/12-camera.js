// The paper becomes the surface of the lake. Track the moving pen and yaw
// from a side view into a low view along the already inked path. The ink
// and the glints on the water use the very same ground plane.
const roadLens=(()=>{
  // t, pen on screen, horizon, yaw to the right of the line in degrees,
  // perspective coefficient (×1000), magnification, field curvature.
  const keys=[
   [64.32,596,407,233,89,0,1.14,0],
   [64.63,483,464,232,70,.35,1.23,0],
   [64.92,433,528,234,45,1.19,1.49,0],
   [65.17,483,465,230,22.7,1.88,1.79,1],
   [65.41,551,430,224,14.7,2.06,1.96,9],
   [65.61,615,428,221,7.1,2.11,2.04,20],
   [65.81,644,429,220,2.23,2.1,2.07,25],
   [66.01,653,426,220,.87,2.09,2.04,19.3],
   [66.22,642,425,221,2.67,2.1,2,15.8],
   [66.43,608,426,222,8.88,2.08,1.95,9],
   [66.63,543,442,225,20.44,1.97,1.86,4],
   [66.83,469,509,229,37.8,1.61,1.67,1.5],
   [67.04,414,556,232,54.2,1.20,1.49,0],
   [67.23,365,521,235,61.3,.745,1.34,0],
   [67.43,367,468,238,71.9,.339,1.26,0],
   [67.68,422,423,240,80.1,.1,1.21,0],
   [68.03,573,462,241,88,0,1.17,0]
  ];
  const rows=keys[0].slice(1).map((_,i)=>keys.map(v=>[v[0],v[i+1]]));
  function lens(t,base,far){
    const [x,y,horizon,theta,k,z,bend]=rows.map(row=>spline(row,t));
    const a=theta*pi/180,sa=sin(a),ca=cos(a),fall=k*.001;
    const dip=mix(z,(y-horizon)*fall,S(.00004,.00186,fall));
    const amount=S(64.31,64.77,t)*(1-S(67.45,68.04,t));
    const deep=S(64.54,65.38,t)*(1-S(66.66,67.46,t));
    const pen=wayTip(t);
    function project(X,Y,h=0){
      const dx=X-WAY-pen[0],dy=Y-BASE-pen[1];
      const d=ca*dx-sa*dy,b=sa*dx+ca*dy;
      const q=1/Math.max(.116,1+fall*d-h*.0008);
      const px=x+z*q*b+bend*q*(q-1),py=y-dip*d*q;
      if(h)return far(X,Y,h);
      if(amount===1)return [px,py];
      const normal=base(X,Y,h);
      const u=amount;
      return [mix(normal[0],px,u),mix(normal[1],py,u)]
    }
    return {project,horizon,amount,deep,z,theta,x,y,pen}
  }
  return (t,cam)=>{
    if(t<=64.31||t>=68.10)return cam;
    // Distant scenery stays upright as the near plane turns. Match
    // the arriving snow pass smoothly before returning to the page.
    const sky=cam.slice(),weight=1-S(67.39,68.04,t);
    sky[6]=0;sky[5]=mix(-.02,-.034,weight);
    sky[0]=mix(sky[0],WAY+2370-(68.1-t)*215,weight);
    sky[3]=mix(sky[3],592,weight);
    const L=lens(t,station(cam),station(sky));
    cam.river=L;
    return cam
  }
})();
const voyage=(()=>{
 const keystory=[
 [0,-4810,-121,1.24,620,365,0,0],[1.62,-4810,-121,1.24,620,365,0,0],[2.56,-4688,-101,1.12,638,357,.028,0],
 [4.31,-4050,-145,.975,620,384,.042,0],[6.24,-3180,-143,.744,618,339,-.023,0],
 [7.52,-2764,-113,.737,639,355,.015,0],[8.76,-2564,-141,.979,645,355,.012,0],
 [9.71,-2352,-190,1.316,640,360,0,0],[10.83,-2350,-190,1.978,640,359,0,0],
 [11.54,-2350,-190,2.014,640,360,0,0],[11.93,-2121,-159,1.63,629,357,0,0],
 [12.49,-1345,-119,1.328,610,354,0,0],[12.99,-1275,-134,1.475,604,365,0,0],
 [13.89,-1214,-129,1.41,618,361,0,0],[14.72,-1162,-126,1.304,630,356,0,0],
 [15.54,-1125,-125,1.244,639,354,0,0],[16.18,-1106,-126,1.197,643,353,0,0],
 [17.33,-1116,-107,1.146,640,356,0,0],[19.06,-1116,-107,1.146,640,356,0,0],
 [19.61,-410,-93,.935,612,363,-.043,0],[20.12,198,-102,.958,532,373,-.104,0],
 [20.74,463,-135,1.109,512,369,-.048,0],[21.5,484,-159,1.053,475,335,0,0],
 ...dayCamera,
 ...[[45.13,189,0,1.35,604,412],[45.7,484,0,2.18,612,437],[46.25,754,0,2.94,620,456],[47.32,1213,0,3.6,614,468],[47.64,1351,0,3.6,607,468],[48.95,1810,0,1.83,613,448],[50.07,2224,0,1.15,618,408],[52.71,3165,0,1.19,611,413],[53.33,3365,0,1.2,627,417],[54.73,3880,0,1.01,606,406],[55.64,4370,0,.936,587,389,.026],
 [56.46,4550,0,1.08,581,377,-.025],[57.7,4600,0,1.203,586,372,-.045],
 [58.61,4600,0,1.225,586,372,-.014],[59.37,4609,0,1.121,578,370,.019],
 [60.43,4656,0,.87,548,371,.037],[61.01,4907,0,.858,622,397,.026]].map(([t,x,y,z,a,b,r=0])=>[t,WX+x,BASE+y,z,a,b,r,0]),
 ...wayCamera.map(([t,x,y,...r])=>[t,WAY+x,BASE+y,...r]),
 ...[[96.48,465,0,.9,611,425],[97.42,915,42,1.15,612,408],[98.46,1147,40,1.45,616,402],[99.9,1340,65,1.77,604,407],[100.64,1573,95,1.39,593,426],[101.61,2153,154,1.06,578,416],[102.73,2435,152,1.03,548,408],[103.87,2717,127,1.08,556,419],[105.01,3080,19,1.65,587,381],[105.96,3091,22,2.11,601,359],[106.87,3091,22,1.86,601,355]].map(([t,x,y,z,ox,oy])=>{let [a,b]=Atlas.bend(x,y);return [t,CUT+a,BASE+b,z,ox,oy,-Math.max(0,(x-Atlas.O)/Atlas.L),0]})];
 const late=[
 [115.2,650,455,1,650,455],[115.64,650,455,1,650,455],[116.36,650,455,1.06,644,445],
 [117.64,890,455,1.16,631,427],[119.23,1311,463,1.09,603,424],[120.96,1776,461,1.09,596,428],
 [121.83,2070,337,.976,601,365],[122.39,2347,326,1.09,584,344],[122.97,2540,332,1.035,586,352],
 [123.64,3467,363,.958,602,366],[124.65,3720,383,1.12,587,370],[125.53,3749,374,1.21,556,364],

 [126.21,4209,346,1.18,550,367],[126.62,4485,259,1.11,551,363],
 [127.16,4774,119,1.086,563,358],[127.68,4810,97,1.15,570,358],
 [129.24,4810,97,.967,570,358]
 ].map(v=>[...v,0,0]);

 function kframe(list){
  let tables=Array.from({length:7},(_,i)=>list.map(row=>[row[0],row[i+1]]));
  return t=>tables.map(v=>spline(v,t))
 }
 let a=kframe(keystory),b=kframe(late);
 function camera(t){
  if(t>=115.13)return b(t);
  if(t<106.87)return roadLens(t,a(t));
  const [x,y,z,u,v,roll]=a(106.87);
  const f=S(106.87,108.98,t),scale=z*Math.pow(251/(Atlas.L*z),f),r=clamp((1/scale-1/z)/(Atlas.L/251-1/z));
  return [mix(x,CUT+Atlas.O,r),mix(y,BASE+Atlas.L,r),scale,mix(u,592,f),mix(v,357,f),mix(roll,0,f),0]
 }
 function nib(t){
  let delta=(p,x,y)=>[p[0]+x,p[1]+y];
  if(t<21.8)return titleInk.tip(t);
  if(t<44.5)return dayTip(t);
  if(t<61.55)return delta(duo.tip(t),WX,BASE);
  if(t<95.55)return delta(wayTip(t),WAY,BASE);
  if(t<114.95)return delta(Atlas.bend(...thread.tip(t)),CUT,BASE);
  return second.tip(t)
 }
 return {camera,nib}
})();
/* Deceleration at changes of direction is shared by the view, both inks and
   the stylus. The soundtrack and the lyric clock always stay in real time. */
const joins=[21.5,21.8,44.5,46.25,61.55,64.25,95.55,97.91,127.7];
function handTime(t){
 for(let mid of joins){
  let d=t-mid,range=mid===64.25?.235:mid===46.25?.22:.166;
  if(Math.abs(d)<range){
   let f=Math.abs(d)/range;return mid+d*(.016+.984*(1-Math.pow(1-f**3,3)))
  }
 }
 return t
}

/* Distant ink on a sequence of parallel, smoke-transparent sheets.
   Negative heights attenuate the tracking speed of the foreground.
   Every contour and pinhole is seeded once in the scene coordinate frame. */
const distances=(()=>{
 let s=512724;const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
 const seed=Array.from({length:348},()=>[r(),r(),r(),r(),r()]);
 const peaks=Array.from({length:9},(_,j)=>samples(400,i=>{
   const x=-610+i*3010;
   let p=x*.0052+.73*j;
   let f=.31*sin(1.31*p)+.215*cos(3.28*p+j)+.11*sin(4*p+.6)+.09*cos(p*9-j*2)+.051*sin(p*17.4)+.024*sin(p*35.7)+.019*(r()-.5);
   return [x,f]
 }));
 function lay(cam,x0,y0,h,opacity,fn){
  if(opacity<.002)return;
  let [x,y,z,ox,oy,a]=cam,d=1/(1-.0008*h),f=1+Math.tanh(Math.log(z))*.67*d;
  alp(opacity,()=>{
   c.translate(640+d*(ox-640+x0-x),360+d*(oy-360+y0-y));c.scale(f,f);c.rotate(a*d*.25);c.translate(-640,-360);fn()
  })
 }
 function wash(y,h,col,a){
  const g=c.createLinearGradient(0,y-h,0,y+h);
  g.addColorStop(0,col+'00');g.addColorStop(.46,col);g.addColorStop(1,col+'00');
  alp(a,()=>{c.fillStyle=g;c.fillRect(-620,y-h,3100,h*2)})
 }
 function ridge(j,y,amp,col,op,trees=false){
  let pts=peaks[j];
  let g=c.createLinearGradient(0,y-amp*.5,0,y+amp*.62);
  g.addColorStop(0,col);g.addColorStop(.38,col+'ac');g.addColorStop(1,col+'00');
  for(let m=0;m<3;m++)alp(op*[.17,.26,.79][m],()=>{
   c.fillStyle=g;c.beginPath();c.moveTo(-610,y+amp);
   for(let [x,v] of pts)c.lineTo(x,y+amp*v-((2-m)*(4+3*sin(x*.021+j))));
   c.lineTo(2400,y+amp);c.closePath();c.fill()
  });
  if(trees)alp(op*.65,()=>{
    for(let i=22;i<360;i++){
     let [x,u]=pts[i],dy=y+amp*u,l=3+seed[i%287][3]**3*14;
     if(sin(.017*x+j)>.42)line([[x,dy+2],[x-.8,dy-l]],col,l*.28,.68);
    }
  })
 }
 function cloud(j,y,col,a){
   for(let i=0;i<15;i++){
    let [u,v,b,q,w]=seed[j*16+i];
    let x=u*2450-415,Y=y+83*cos(.005*x+j)+97*(v-.5);
    glow(x,Y,265+241*w,col,a*(.63+.37*b),.048+.189*q,.086*(b-.6))
   }
 }
 function reed(age,y,tint,f){
  for(let i=0;i<125;i++){
   let [u,v,w,p,q]=seed[i+68],x=u*2050-310;
   let Y=y+79*w+25*sin(x*.008),h=(25+85*p)*(.94-.29*sin(x*.01)),d=21+14*sin(.76*age+.021*x)+8*v;
   let k=1.2+1.63*q;
   let blade=samples(10,a=>[x+d*a*a+v*a*25,Y-h*a]);
   let col=i%4?tint:'#b58d5c';
   sizePath(blade,col,blade.map((_,j)=>k*(1-j/11)),f*(.28+.6*q));
   if(p>.43){
    let [xx,yy]=blade.at(-1);
    let plume=samples(7,a=>[xx+a*d*.67,yy-h*(.24+.16*q)*a*(1-.21*a)]);
    sizePath(plume,col,plume.map((_,j)=>k*(.36+1.38*sin(j*pi/7))),f*.81)
   }
  }
 }
 function eaves(x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  let tone='#545f61';
  let a=V.curve([-113,-31],[-87,-10,-35,-31,-14,-64],[14,-64],[39,-32,91,-10,113,-31],
    [101,-10,86,-7,64,-6],[0,-2,-74,-2,-98,-13],[-108,-19]);
  c.fillStyle=tone;c.beginPath();for(let pt of a)c.lineTo(...pt);c.closePath();c.fill();
  for(let i of [-1,1]){
   line([[95*i,-19],[117*i,-35]],tone,2);
   for(let u of [20,65])line([[u*i,-8],[u*i,63]],tone,4.6)
  }
  line([[-15,-64],[0,-79],[15,-64]],tone,2.2);
  line([[-83,44],[83,44]],tone,7);
  for(let j=-6;j<=6;j++)line([[j*12,27],[j*12,42]],tone,1.9);
  line([[-82,27],[82,27]],tone,2.1);
  c.restore()
 }
 return function distances(t,P,cam){
   if(t<21.6){
    let a=1-S(19.34,21.55,t),warm=S(7.2,11.6,t);
    lay(cam,-4100,-121,-13300,a,()=>{
     wash(474,236,'#ebc28d',.107+.047*warm);
     glow(811,400,506,'#f6ae75',.062+.156*warm,.53);
     cloud(0,214,'#dfb987',.105);
     ridge(5,500,66,'#957551',.172);
     cloud(2,478,'#fff7de',.62)
    });
    lay(cam,-3720,-155,-7780,a,()=>{
     ridge(3,542,71,'#9d846b',.165);
     cloud(4,522,'#f1b586',.139);
     glow(902,552,752,'#fff8e4',.77,.094,-.012);
     wash(613,96,'#d8b086',.095)
    });
    return
   }
   if(t>=43.88&&t<65.3){
    let v=S(44.5,45.67,t)*(1-S(63.86,65.16,t)),h=S(48.34,50.78,t)*(1-S(54.32,56.91,t)),gold=S(54.79,56.67,t);
    lay(cam,WX+2420,-204,-10100,v,()=>{
     wash(335,342,'#eeae7b',.135);
     glow(631,233,446,'#fff5b7',.42,.82);
     cloud(2,175,'#d68660',.145);
     cloud(6,285,'#fffbe8',.48);
     ridge(4,454,115,'#a06845',.091+h*.159);
     cloud(1,544,'#dca474',.107)
    });
    lay(cam,WX+3020,-192,-6230,v*h,()=>{
     ridge(8,539,141,'#946b52',.204,true);
     ridge(3,611,128,'#aa7643',.129);reed(t,694,'#857043',.28)
    });
    lay(cam,WX+3000,-192,-5780,v,()=>{
     cloud(4,606,'#fff9df',.42);
     for(let [i,[x,y,b,d,j]] of seed.slice(0,108).entries()){
      let u=x*2210-445,w=y*747-27,u0=sin(1.61*t+i*13);
      if(i>28&&gold<.01)continue;
      let f=i<28?.86:gold*.89;
      if(i>=28&&sin(x*22+y*7)>.41)continue;
      glow(u,w,(i<28?5:21)+d*d*(8+44*gold),i%3?'#ebbb5c':'#fffef4',f*(.18+.12*u0),.74+.26*b);
      if(i<28)alp(f*(.36+.26*u0),()=>dot(u,w,1.16+1.46*j,'#e6b059'))
     }
    });return
   }
   if(t>=100.62&&t<107.9){
    let a=S(100.62,102.06,t)*(1-S(106.42,107.84,t));
    lay(cam,CUT+2200,BASE+120,-6730,a,()=>{
     wash(427,232,'#a9b9ae',.138);ridge(7,473,138,'#667879',.191);
     alp(.028,()=>{eaves(1034,438,1.04);eaves(808,462,.561);eaves(283,476,.67);eaves(1238,451,.76)});
     cloud(3,439,'#fff8e4',.54);ridge(2,537,98,'#637572',.16,true);
     cloud(0,206,'#d58978',.14);cloud(4,608,'#f4bc9f',.18)
    });return
   }
   if(t>115.13&&t<130.53){
    let green=S(119.66,121.58,t)*(1-S(123.07,124.93,t)),d=S(123.26,127.58,t);
    let a=S(115.13,116.41,t);
    lay(cam,2440,390,-9320,a,()=>{
     wash(424,325,'#85b3ab',.088+.095*green);
     ridge(1,522,146,'#587873',.178,true);
     cloud(4,507,'#fffbe8',.49);
     ridge(7,571,95,'#69856b',.169,true);
     cloud(2,319,'#a6bea3',.071+.112*green);
     if(d>0){
      wash(48,431,'#716f9b',d*.295);wash(433,291,'#ed995f',d*.27);
      glow(946,447,456,'#ffcf7d',.42*d,.506);
      cloud(1,162,'#997799',.164*d);cloud(7,351,'#f6b56f',.211*d);
      ridge(5,611,206,'#5c6477',d*.244);
      cloud(5,647,'#ffe0bf',.47*d)
     }
    });
    lay(cam,2010,395,-5420,a*green,()=>{reed(t,686,'#557858',.28);cloud(2,687,'#acb996',.19)});
   }
 }
})();

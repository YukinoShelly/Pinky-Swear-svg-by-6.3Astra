// Scene II. The red path never depends on the camera. Arc lengths, the 32
// stitches and the independent watercolour field all live on the same sheet.
const dayCamera=[
 [21.80,485,-162,1.052,475,334,0,0],
 [22.87,489,-155,1.079,475,334,0,0],
 [24.14,476,-179,1.171,475,334,0,0],
 [25.46,474,-155,1.114,475,334,0,0],
 [26.80,485,-149,1.025,475,334,0,0],
 [27.55,533,-143,.979,481,336,.012,0],
 [28.72,718,-126,.889,548,338,-.023,0],
 [30.03,935,-124,.822,612,341,-.061,0],
 [31.08,1026,-130,.752,646,345,-.074,0],
 [32.06,1066,-144,.717,649,343,-.027,0],
 [32.99,1136,-172,.718,639,339,0,0],
 [33.64,1276,-216,.77,586,338,0,0],
 [34.53,1420,-295,.896,505,338,0,0],
 [35.19,1600,-303,.995,478,334,0,0],
 [36.28,1797,-182,1.185,475,334,0,0],
 [37.47,1834,-127,1.37,475,334,0,0],
 [37.92,1868,-113,1.35,475,334,-.004,0],
 [38.56,2050,-22,1.12,475,334,-.067,.096],
 [39.45,2428,103,1.06,475,334,-.25,.317],
 [40.41,2790,127,.82,475,334,-1.17,.587],
 [41.09,3041,98,.64,475,334,-1.92,.475],
 [41.65,3250,-16,.65,475,334,-1.60,.277],
 [42.38,3441,-106,.839,475,334,-.36,.079],
 [43.46,3495,-183,1.39,475,334,.018,0],
 [44.50,3500,-192,1.05,475,334,0,0]
];
function dayNight(t){return S(30.53,31.38,t)*(1-S(38.24,39.36,t))}
const daySheet=(()=>{
 let seed=493297,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const tracks=[];
 function part(a,b,pts,pace=.22){tracks.push({a,b,r:V.route(pts),pace})}
 // In screen coordinates, increasing sine sweeps the needle from six
 // towards five. Taper the offset into the shared tangent at both ends.
 const stitch=samples(960,u=>{
   let k=162+3.28*S(0,.026,Math.min(u,1-u));
   return [485+k*sin(u*TAU),-162+k*cos(u*TAU)]
 });
 part(21.8,26.65,stitch,.15);
 part(26.65,31.08,V.curve([485,0],
   [546,0,575,-21,641,-21],[704,-21,732,4,792,4],
   [862,4,879,-30,937,-30],[986,-30,1002,-7,1044,-7],
   [1068,-7,1081,-12,1095,-18]),.21);
 part(31.08,33.21,V.curve([1095,-18],
   [1208,-66,1234,-224,1314,-315]),.19);
 part(33.21,36.10,V.curve([1314,-315],
   [1392,-404,1487,-429,1588,-364],
   [1667,-313,1688,-249,1768,-201.8],
   [1792,-187.8,1809,-178.1,1830,-166]),.17);
 // Both loops and the central fold are one stroke, over a crossed silk band.
 part(36.10,37.05,V.curve([1830,-166],
   [1810,-181,1763,-202,1755.2,-187],[1745,-163,1800,-159,1830,-166],
   [1852,-211,1899,-236,1904,-215],[1910,-190,1862,-169,1830,-166],
   [1820,-165,1823,-153,1834,-160],[1841,-167,1828,-175,1826,-169],[1825,-167,1828,-167,1830,-166]),.22);
 part(37.05,37.69,V.curve([1830,-166],[1888,-132.5],
    [1891,-130.8,1892,-129.4,1892,-125.6],[1892,13],[1892,24,1897,29,1907,29]),.14);
 part(37.69,38.91,V.curve([1907,29],[2033,29,2074,165,2225,165]),.11);
 part(38.91,41.48,V.curve([2225,165],[2395,165,2980,165,3150,165]),.03);
 part(41.48,42.60,V.curve([3150,165],[3274,165,3289,108,3325,20],
   [3360,-67,3397,-137,3488,-141.6]),.18);
 // An overhead view of a ladle. The brush tucks under the lip and
 // overlaps its entry with a soft turning movement on the lower arc.
 const poolLip=V.curve([3488,-141.6],
   [3525.2,-143.5,3552.6,-156.8,3552.6,-192.4],
   [3552.6,-221.2,3528.6,-244.5,3499.4,-244.5],
   [3470.4,-244.5,3448.6,-221.5,3448.6,-193.4],
   [3448.6,-161.3,3473.8,-144,3500,-144]);
 part(42.6,43.8,poolLip,.1);
 part(43.8,44.5,[[3500,-144],[3660,-144]],0);
 const sky=Array.from({length:1120},()=>[rand()*3300-300,rand()*1500-1100,rand()*TAU,.44+1.45*rand()**4,rand()]);
 // Jittered, separated positions with natural clearances around the red path.
 const pools=[];
 const sites=[
 [2115,-273],[2230,253],[2273,17],[2330,-442],[2405,-164],[2436,388],[2513,269],[2530,37],[2562,-336],
 [2641,521],[2643,-533],[2679,-137],[2705,295],[2774,0],[2785,-364],[2829,434],[2852,236],[2858,-203],
 [2914,-571],[2950,-82],[2976,323],[2979,48],[3015,588],[3040,-380],[3110,423],[3125,-174],[3132,265],
 [3172,27],[3203,-521],[3241,570],[3243,-316],[3262,335],[3300,-133],[3370,182],[3385,-422],[3424,419],
 [3460,38],[3477,-650],[3559,260],[3611,-426],[3682,-40],[3717,489],[3767,-235],[3800,161],[3814,-645],
 [3881,-475],[3924,385],[3954,9],[4043,-201],[4098,234],[4111,-535],[4266,0],
 [2753,666],[2990,750],[3377,639],[3361,-633]];
 for(let i=0;i<sites.length;i++){
   let [x,y]=sites[i],q=rand(),r=29+22*q;
   let start=38.33+2.92*clamp((x-2080)/1620)+.49*rand()-.38*clamp(abs(y)/400);
   if(x<3350)start-=.36*S(2170,2730,x)*(1-S(2890,3350,x));
   if(i>=52)start=[38.89,39.34,39.53,39.62][i-52];
   pools.push([x,y,r,(i*7+Math.floor(i/8))%6,start,rand()*TAU,rand()>.42?'#5f787a':'#8a765c']);
 }
 // One periodic multi-scale pigment map, resampled in world coordinates.
 let tex=null;
 function pigment(){
  if(tex)return tex;
  const n=new Float32Array(1024*1024);
  for(let oct=0;oct<8;oct++){
   let count=8<<oct,sz=1024/count,amp=77*.73**oct,bits=count-1;
   let slab=Float32Array.from({length:count*count},()=>amp*(rand()-.5));
   for(let y=0;y<1024;y++){
    let v=y/sz|0,fy=smooth(y/sz-v),a=v*count,b=(v+1&bits)*count;
    for(let x=0;x<1024;x++){
     let u=x/sz|0,m=u+1&bits,fx=smooth(x/sz-u);
     n[y*1024+x]+=mix(mix(slab[a+u],slab[a+m],fx),mix(slab[b+u],slab[b+m],fx),fy)
    }
   }
  }
  tex=n;return tex
 }
 let disc=null;
 function sunPaper(){
   if(disc)return disc;
   const n=pigment();
   disc=createCanvas(486,486);
   let ctx=disc.getContext('2d'),image=ctx.createImageData(486,486),pix=image.data;
   for(let j=0;j<486;j++)for(let i=0;i<486;i++){
     let x=(i-243)/243,y=(j-243)/243,rad=Math.sqrt(x*x+y*y);
     let k=4*(j*486+i),a=n[(j+97)*1024+i+87],b=n[1024*((Math.floor(j*.74+i*.047)+533)&1023)+Math.floor(i*.44)];
     let stain=.0037*a+.0018*b,lower=S(-1.15,.96,y+.09*x+stain);
     let strand=1-S(.013,.096,Math.abs(y-.128+.053*x+a*.0009));
     let rim=S(.71,.996,rad+.00091*b);
     pix[k]=247-42*lower-13*rim+3*strand+12*stain;
     pix[k+1]=177-97*lower-14*rim+13*strand+68*stain;
     pix[k+2]=91-41*lower-10*rim+9*strand+54*stain;
     pix[k+3]=255
   }
   ctx.putImageData(image,0,0);return disc
 }
 return {tracks,sky,pools,poolLip,pigment,sunPaper};
})();
function dayPhase(t,s){
 let u=clamp((t-s.a)/(s.b-s.a));
 // Six, four, twelve, half past nine and six again. Tangents match
 // across the two lyric hand-offs so that neither camera nor nib jumps.
 if(s.a===21.8)return spline([[21.8,0],[22.04,.008],[23.12,.099],[23.66,1/6],[24.53,.5],[25.13,17/24],[26.36,.956],[26.65,1],[26.91,1.033]],t);
 if(s.a===42.6)return u+.77*u*u*(1-u);
 if(s.a===43.8)return smooth(u)+.128*u*(1-u)*(1-u);
 return mix(u,smooth(u),s.pace)
}
function dayTip(t){
 for(let s of daySheet.tracks)if(t<=s.b)return s.r.pos(dayPhase(t,s));
 return [3660,-144]
}
// Upper / lower cloud ledges and the edges facing the paper are different
// shorelines. Hold them in world coordinates while the view slips past.
const dayBand=(()=>{
 const deep=new Float32Array(3200),low=new Float32Array(3200);
 const left=new Float32Array(2000),right=new Float32Array(2000);
 function bank(x,list){
   let v=0;
   for(let [c,r,h] of list){
    let q=(x-c)/r,s=1-q*q;
    if(s>0){
      let b=h*(Math.sqrt(s+.044)-.21)*S(0,.4,s);
      v=Math.max(b,v)+19*(1-S(0,74,abs(v-b)))*S(0,32,b)*S(0,32,v)
    }
   }
   return v
 }
 for(let j=0;j<3200;j++){
   let mid=-181-138*gauss(j-1378,295)+53*gauss(j-1945,241);
   deep[j]=mid-348-157*gauss(j-2090,284)+bank(j,[[121,149,125],[365,184,96],[597,141,69],[764,186,145],[1044,176,67],[1291,170,43],[1451,145,69],[1974,166,30],[2206,150,36]]);
   low[j]=mid+364-bank(j,[[211,162,115],[422,148,56],[604,143,101],[848,205,154],[1091,132,80],[1291,128,71],[1498,208,113],[1745,144,117],[2020,240,144],[2383,240,97]]);
 }
 for(let k=0;k<2000;k++){
   let y=k-1000;
   left[k]=104+bank(y,[[-378,190,204],[-158,131,89],[19,127,135],[183,130,204]]);
   right[k]=3090-775*S(52,238,y)-584*S(128,480,-y)-bank(y,[[-481,140,111],[-331,108,156],[-9,132,185],[138,123,233],[267,165,242]])
 }
 for(let a of [low,deep,left,right]){let b=a.slice();for(let i=42;i<a.length-42;i++){let u=0; for(let j=-41;j<=41;j++)u+=b[i+j]*(42-abs(j));a[i]=u/1764}}
 return (x,y)=>{
   if(x<0||x>3198||y<-999||y>998)return -850;
   let i=x|0,j=y+1000|0,u=x-i,v=y+1000-j;
   let a=y-mix(deep[i],deep[i+1],u),b=mix(low[i],low[i+1],u)-y;
   let e=x-mix(left[j],left[j+1],v),f=mix(right[j],right[j+1],v)-x;
   let k=Math.min(a,b),l=Math.min(e,f);
   return Math.min(k,l,3115-x,3188-x,x-11)-32*(1-S(0,152,abs(k-l)))
 }
})();
const dayWash=(()=>{
 const w=640,h=360,s=createCanvas(w,h),q=s.getContext('2d'),im=q.createImageData(w,h),d=im.data;
 return (t,P)=>{
  if(t<=26.8||t>=45.12)return;
  let tex=daySheet.pigment();
  let a=t<38?485:t<39.9?2320:t<42?3200:3500,[x0,y0]=P(a,0),[x1,y1]=P(a,100),[x2,y2]=P(a+100,0),[x3,y3]=P(a+100,100);
  let sc=Math.hypot(x1-x0,y1-y0)/100,sc2=Math.hypot(x3-x2,y3-y2)/100;
  let ca=(y1-y0)/(100*sc),sa=-(x1-x0)/(100*sc),k=(sc/sc2-1)/100;
  let ax=(ca*(x2-x0)+sa*(y2-y0))*(1+100*k)/100,inv=1/sc;
  const sun=S(26.8,28.36,t)*(1-S(30.43,31.1,t)),reach=mix(142,1160,S(26.79,29.85,t));
  const flood=2700-2990*S(30.19,31.56,t),gate=3550-2050*S(38.37,39.21,t);
  const dusk=S(29.76,31.00,t)*(1-S(38.63,39.52,t));
  const lake=S(38.06,39.54,t)*(1-S(44.06,45.12,t));
  for(let j=0,i=0;j<h;j++){
   let sx=1-x0,sy=j*2+1-y0,dx=ca*sx+sa*sy,dy=ca*sy-sa*sx;
   for(let col=0;col<w;col++,i+=4,dx+=2*ca,dy-=2*sa){
    let rx=dx/(ax-k*dx);
    if(1+k*rx<=0){d[i+3]=0;continue}
    let x=a+rx,y=dy*inv*(1+k*rx),xx=x*.54+2048,yy=y*.54+2048;
    let X=Math.floor(xx),Y=Math.floor(yy),fx=xx-X,fy=yy-Y;
    let u=X&1023,v=(Y&1023)<<10,l=X+1&1023,b=Y+1&1023;b<<=10;
    let n=mix(mix(tex[u+v],tex[l+v],fx),mix(tex[u+b],tex[l+b],fx),fy);
    let xe=x-485,ye=y+162;
    let grain=tex[(((Y*2+561)&1023)<<10)+((X+82)&1023)];
    let aa=0,rr=0,gg=0,bb=0;
    if(sun>.001){
      let stretch=1-S(reach*.45,reach+103,abs(xe)-.33*n);
      let w=ye+.036*xe+.58*n;
      let halo=1-S(130,467,Math.sqrt(xe*xe+ye*ye));
      let bank=1-S(58,231,abs(w+10));
      let mist=1-S(12,96,abs(w-57-.24*grain));
      let stroke=1-S(4,54,abs(w+67-.32*grain));
      let gold=1-S(2,51,abs(w+16-.28*grain));
      let hue=clamp(.17+.69*mist+.35*stroke+.0027*grain);
      aa=sun*stretch*(.122*halo+.16*bank+.267*mist+.137*stroke+.129*gold)*(.953+.00141*n+.00133*grain);
      rr=250-14*hue;gg=189-70*hue+n*.23;bb=89-28*hue+n*.21
    }
    if(lake>.001){
      // Ink shoals in a more distant plane, seen through layers of water.
      let xh=x+.027*rx,yh=y*1.043;
      let r=tex[((Math.floor(xh*.27)&1023))+((Math.floor(yh*.86)&1023)<<10)];
      let z=yh+365+48*sin(xh*.0051)+21*cos(xh*.0091),zz=z+r*.21;
      let tint=.112*(1-S(150,720,abs(yh-68+n*1.4)))+.136*(1-S(15,259,abs(z-83+grain*1.19)));
      for(let m=0;m<2;m++){
        let edge=zz+57*m+26*cos(.012*xh+3*m)+11*sin(.0155*xh+1.2*m)+n*.68;
        tint+=(.155-.06*m)*S(-12,17,edge)*(1-S(20,115,edge))*(.89+.004*r)
      }
      tint+=.062*(1-S(2,13,abs(zz-53+.17*grain)))*S(-15,24,n);
      aa=lake*S(.114,.647,1/(1+k*rx))*(tint*1.02+.082+.016*sin(x*.005+y*.016));rr=88+.52*r;gg=158+.38*r;bb=157+.28*r
    }
    if(dusk>.0001){
      let band=dayBand(x,y)+n*.188+grain*.041;
      let depth=band+.42*grain+.40*n;
      let cloud=dusk*S(0,202,x)*(1-S(2920,3190,x))*(.26*(1-S(22,320,abs(depth+42)))+.175*(1-S(2,96,abs(depth+80)))+.07*(1-S(0,58,abs(depth+192))))*(.94+.003*n);
      let mixW=cloud/(cloud+aa*(1-cloud)||1);
      aa=cloud+aa*(1-cloud);
      rr=mix(rr,255,mixW);gg=mix(gg,176+.21*n+.23*grain,mixW);bb=mix(bb,97+.37*n+.41*grain,mixW);
      let rise=S(-120,310,x-flood-.095*ye+.38*n+96*cos(ye*.011));
      let stay=S(-96,207,gate-x-.22*ye+.22*n+53*cos(ye*.016));
      let wet=S(-39,37,band)*rise*stay*dusk;
      let tone=clamp((y+450)*.00142+n*.0039),op=wet*clamp(.974-.037*tone+.0005*n);
      let sum=op+aa*(1-op);
      if(sum<.002){d[i+3]=0;continue}
      let blend=op/sum,cloudInk=.178*n+.065*grain+tone*23,edgePig=10*wet*(1-wet)*4;
      rr=mix(rr,12+cloudInk-edgePig,blend);
      gg=mix(gg,36+cloudInk*1.19-edgePig,blend);
      bb=mix(bb,67+cloudInk*1.32-edgePig,blend);
      aa=sum
    }
    d[i]=rr;d[i+1]=gg;d[i+2]=bb;d[i+3]=255*aa
   }
  }
  q.putImageData(im,0,0);c.drawImage(s,0,0,1280,720)
 }
})();

// A single skiff from the ink of the poem to open water. The anchor lies
// on the waterline. Local units are in the 1280 by 720 design space.
function riverSkiff(x,y,k,t,alpha=1,dye=1){
 if(k<=0||alpha<.002)return;
 const paper='#59817e',ink=rgb(paper,'#233b3b',dye),gold=rgb(paper,'#d3a051',dye);
 const wave=3.95*t-.4,arm=sin(wave),swing=.018*sin(wave+.55);
 const fill=(p,col,opacity=1)=>alp(opacity,()=>{
   c.fillStyle=col;c.beginPath();for(let v of p)c.lineTo(...v);c.closePath();c.fill()
 });
 alp(alpha,()=>{
  c.translate(x,y);c.scale(k,k);
  // Long, broken reflections are fainter than the receding wake.
  for(let i=0;i<7;i++){
    let q=wave*.69+1.73*i,rx=-81+i*9+sin(q)*2,ry=5.2+i*2.71;
    let w=53-4.75*i,pts=samples(24,u=>[mix(rx,w,u),ry+.63*sin(q+6*u)+.28*cos(q+16*u)]);
    line(pts,i===1||i===4?gold:ink,i===1?1.38:.89,.43-.043*i);
    line(pts.slice(11+i%3,20),i%3?'#f9eacb':'#699390',1.26,.46*dye)
  }
  c.rotate(swing);
  // A russet pennant and a dab of red light, tied to the bow.
  line([[31,-7],[30,-49]],ink,1.48);
  let flap=sin(5.3*t+.4),tail=cos(5.3*t+1);
  const ribbon=V.curve([30,-47],[21,-44+2*flap,13,-53+2*tail,1,-46+3*tail],
    [9,-45+3*tail],[3,-40+2*tail],[13,-45+2*flap,21,-34+2*flap,30,-39]);
  fill(ribbon,rgb(paper,'#bb3025',dye),.34+.66*dye);
  line(ribbon.slice(0,10),rgb(paper,'#a53124',dye),.91,.87);
  dot(30,-49,1.39,gold);
  const boat=V.curve([-54,-8],[-30,-1,26,-2,58,-12],[47,-3,48,2,34,3],[-31,4],[-43,3,-46,-5,-54,-8]);
  fill(boat,'#273533',dye);line(boat,ink,1.32);
  const arch=V.curve([-16,-5],[-17,-26,-9,-29,-3,-29],[19,-29],[27,-29,32,-20,34,-7]);
  let rush=c.createLinearGradient(0,-29,0,-3);
  rush.addColorStop(0,'#dbad67');rush.addColorStop(.46,'#946039');rush.addColorStop(1,'#553e2a');
  fill(arch,rush,dye);line(arch,ink,1.52);
  for(let j=0;j<4;j++){
    let rib=V.curve([-16+7*j,-7],[-18+7*j,-19,-12+7*j,-29,-4+7*j,-29]);
    line(rib,j===0?ink:rgb(paper,'#f0cb88',dye),1.04,.88)
  }
  const door=V.curve([11,-6],[9,-35,28,-37,32,-7]);
  fill(door,'#192f30',dye);line(door,ink,1.43);
  line(door.map(([u,v])=>[u+1,v+1]),gold,.91,.81);
  line([[-54,-8],[-29,-4],[13,-4],[36,-7],[58,-12]],rgb(paper,'#deab68',dye),1.2);
  line([[37,-19],[37,-8]],ink,1.21);
  alp(dye,()=>{glow(37,-16,7,'#fda544',.53);dot(37,-16,2.31,'#cf552b');dot(37,-16,1.38,'#fed47e')});
  // Standing boatman, palm-leaf hat and the return stroke of his scull.
  let hx=-34+3.1*arm,hy=-28+1.08*arm,grip=-27+3.6*arm;
  line([[-37,-6],[-35,-16],[hx,-24+arm]],ink,2.42);
  line([[-31,-5],[-32,-17],[hx,-23+arm]],ink,1.71);
  fill([[hx,-26+arm],[-40,-14],[-29,-14],[hx+3,-25+arm]],'#394e48',dye);
  dot(hx,hy,2.72,ink);
  const hat=[[hx-8,hy-.3],[hx,hy-5.3],[hx+8,hy-2],[hx-8,hy-.3]];
  fill(hat,'#c28537',dye);line(hat,ink,.98);
  line([[hx,-24+arm],[hx+3,-19+arm],[grip,-19-1.7*arm]],ink,1.85);
  let blade=[-57-9*arm,8+4.8*cos(wave)];
  line([[grip+5,-24-1.7*arm],blade],ink,1.29);
  line([blade,[blade[0]+5,blade[1]-4]],ink,1.93);
  line([[blade[0]-6,blade[1]+1],[blade[0]+6,blade[1]+1]],gold,.86,.66)
 })
}
// The hull touches the knot between the two lines at 24.400 s.
 // Only after clearing the circle does it begin to travel downriver.
 function skiffCourse(t){
   const leave=S(24.67,25.14,t),bob=1.12*leave*sin(3.95*t-.1);
   const dy=S(23.66,24.78,t),point=S(23.66,24.78,24.4);
   const drop=145/point;
   const X=485+(t<=24.68?0:spline([[24.68,0],[24.92,8],[25.13,24],[25.89,83],[26.80,167],
    [27.63,265],[28.76,446],[30.12,681],[31.4,873]],t));
   const Y=-145+drop*dy+(t<=24.62?0:spline([[24.62,0],[25.13,10],[26.8,37],[28.62,75],[30.12,98],[31.4,117]],t))+bob;
   return [X,Y]
 }
// The tide and vapour are different planes. A low warm skein travels
 // with the current; the cooler wall behind it slowly leans upriver.
 // Both are sampled from the same field of pigment as the dawn wash.
 const skiffMist=(()=>{
   const x0=488,y0=-32,step=2.5,w=684,h=168;
   function layer(){
     const sheet=createCanvas(w,h),ctx=sheet.getContext('2d');
     const data=ctx.createImageData(w,h);
     function show(P,z){
       const [x,y]=P(x0,y0,z),[u,v]=P(x0+step,y0,z),[a,b]=P(x0,y0+step,z);
       ctx.putImageData(data,0,0);
       c.save();c.transform(u-x,v-y,a-x,b-y,x,y);c.drawImage(sheet,0,0);c.restore()
     }
     return {d:data.data,show}
   }
   let far,near;
   function paint(t,P){
     if(t<=27.5||t>=31.8)return;
     if(!far){far=layer();near=layer()}
     const pigment=daySheet.pigment();
     function n(x,y){
       let u=Math.floor(x),v=Math.floor(y),f=x-u,g=y-v;
       let a=u&1023,b=(u+1)&1023,j=(v&1023)<<10,k=((v+1)&1023)<<10;
       return mix(mix(pigment[a+j],pigment[b+j],f),mix(pigment[a+k],pigment[b+k],f),g)
     }
     const back=far.d,front=near.d,age=t-27.5,fall=S(30.4,31.66,t);
     const drift=19*age+1.6*age*age+4*sin(1.7*age);
     const lowDrift=32*age-4.7*sin(age*1.25);
     const bankHeight=S(27.5,29.65,t),breathe=S(27.8,30,t);
     const diffuse=1-S(31.07,31.8,t);
     const level=129+9*age;
     for(let j=0;j<w;j++){
       let x=x0+(j+.5)*step,X=x+drift,xx=x-lowDrift;
       let edge=S(531,953,x)*(1-S(1800,2178,x));
       let high=80+13*sin(.014*X)+7*cos(.025*X+.51*age)+12*sin(.005*X);
       let crest=21*sin(.012*xx)+5*cos(.027*xx-.64*age)+5*sin(.042*xx);
       let m=41*sin(.008*X-.3*age)+10*cos(.022*X);
       let cool=.36+.19*sin(.009*xx)+.25*fall;
       let lift=4.5*age+8*sin(.012*X+age*.7);
       let bank=1256-24*(t-29.18)-23*S(30.03,30.8,t);
       let warm=S(28.27,30.27,t)*(1-S(30.46,31.57,t));
       for(let k=0,i=j*4;k<h;k++,i+=4*w){
         let y=y0+(k+.5)*step;
         let ground=S(2,58,y)*(1-S(267,373,y));
         if(!ground||!edge){back[i+3]=front[i+3]=0;continue}
         let a=n(X*.416,1.69*(y+lift)+63);
         let b=n(xx*.32+281,y*2.58-.27*crest+434);
         let grain=n(x*.86+173,y*1.94+818);
         // Negative space between low islands and their reflections.
         let strip=y-high+.62*a+.31*b;
         let ledge=1-S(8,68,abs(strip));
         let liftOff=1-S(3,31,abs(strip+29-.58*b));
         let silver=1-S(6,41,abs(strip-29+.46*b));
         let body=(1-S(18,114,abs(y-183+.38*a-.61*crest)));
         let film=ground*edge*bankHeight*(1-S(30.68,31.73,t));
         let tint=clamp(.19+.49*ledge+.21*body+.19*liftOff+.0031*b-.37*silver);
         let backAlpha=film*clamp(.46*ledge+.22*body+.31*liftOff+.45*silver+.0019*a);
         back[i]=255-103*tint+.24*grain;
         back[i+1]=247-53*tint+.14*grain;
         back[i+2]=222-27*tint+.24*grain;
         back[i+3]=backAlpha*255;
         // A submerged ridge occludes the prow first. Irregular shelves
         // of vapour pass over the cabin, while the upper flag stays clear.
         let levelY=y-level;
         let filigree=n(.61*X+54,2.03*y+.031*X+3*age);
         let h0=levelY+.39*filigree-.28*a+.19*b;
         let stratum=h0-.59*crest-.19*m;
         let bottom=1-S(19,112,abs(stratum-42));
         let curling=1-S(5,42,abs(stratum+10+.49*b));
         let top=1-S(3,26,abs(stratum+40+.31*grain));
         let ribs=1-S(1,14,abs(stratum+7+.21*grain));
         let entry=x-bank+.75*levelY+23*curling+18*bottom+.47*filigree+.52*b+.13*grain;
         let blanket=S(-96,84,entry)*breathe;
         let height=1-S(52,147,abs(stratum));
         let core=blanket*height;
         let stray=S(-392,3,entry+.51*a)*(.27*top+.43*curling+.23*bottom+.06*ribs);
         let cover=clamp(core+(1-core)*stray);
         // The last, low strokes of the oar pass behind the densest layer.
         let pocket=S(-48,84,x-bank+.54*levelY+.15*grain)*S(30.54,31.065,t);
         pocket*=S(50,98,y)*(1-S(216,298,y));
         cover=mix(cover,1,pocket);
         // Local ochre and stone green alternate at the lips of the swells.
         let shade=clamp(.18+.23*bottom+.34*top+.17*cool-.35*curling-.14*ribs+.0041*b-.0025*grain);
         let flare=warm*(.51*curling+.26*ribs+.23*top);
         front[i]=255-64*shade+12*flare+.13*grain+8*fall;
         front[i+1]=247-27*shade-6*flare+.11*grain-7*fall;
         front[i+2]=227-11*shade-24*flare+.15*grain-19*fall;
         front[i+3]=255*diffuse*edge*ground*bankHeight*cover
       }
     }
     far.show(P,-104);
     return near
   }
   return paint
 })();

 function riverVerse(t,P){
   const [X,Y]=skiffCourse(t),[x,y]=P(X,Y),z=pScale(P,X,Y);
   const dye=.14+.86*S(23.64,24.82,t),open=S(23.29,23.67,t);
   const a=open*(.64+.36*S(23.53,24.34,t));
   const mist=skiffMist(t,P);
   const scale=.58+.208*S(23.66,24.93,t)+.27*S(24.99,28.9,t)+.09*S(28.9,30.56,t);
   // A brush of gold where the ink touches the water, then two ripples.
   for(let j=0;j<2;j++){
     const age=t-24.38-j*.18,u=1-Math.pow(1-clamp(age/1.42),2);
     if(u<=0||u>=1)continue;
     let ring=samples(92,v=>P(485+103*u*cos(TAU*v),12+15*u+17*u*sin(TAU*v)));
     line(ring,j?'#64887e':'#c29343',1.04*z,(1-u)*.65)
   }
   let pass=gauss(t-24.43,.154);if(pass>.01)glow(...P(485,5),36*z,'#f1b653',.46*pass);
   // The wake grows from the stern once the boat is clear of the joint.
   const wake=S(24.76,25.46,t)*(1-S(29.45,30.94,t));
   if(wake>0)for(let j=0;j<2;j++){
     let tail=samples(62,k=>P(X-28-(26+105*S(24.77,26.72,t))*k,Y+3+j*9-k*k*(6+2.7*j)+2.27*sin(k*7-3.94*t+j)));
     sizePath(tail,rgb('#467f83','#bc8534',S(26.65,27.74,t)),tail.map((p,i)=>z*(.28+1.04*sin(pi*i/62))),.38*wake)
   }
   // The boat is at full strength even behind the bank. Stop drawing
   // only once the stern and the scull are entirely obscured.
   if(t<31.07)riverSkiff(x,y,z*scale,t,a,dye);
   if(mist)mist.show(P,0)
 }

 // Autumn tide. Build the ridges once, in the dry portion of the sheet.
// The creases and moss marks follow the relief, with mist left at the feet.
const riverMorning=(()=>{
 let state=831701;const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const PIG='#263933',honey='#d39446';
 function blob(p,color,a=1){
  alp(a,()=>{c.fillStyle=color;c.beginPath();for(let v of p)c.lineTo(...v);c.closePath();c.fill()})
 }
 function brush(x,y,w,h,a,ink,f){
   let save=c.globalAlpha;c.globalAlpha=save*f;c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fillStyle=ink;c.fill();c.globalAlpha=save
 }
 function tuft(x,y,h,ink,j){
   let dx=.12*h*(r()-.4);
   line([[x,y+1],[x+dx,y-h*.72],[x+dx*.8,y-h]],ink,.64+h*.014,.93);
   for(let n=0;n<5;n++){
     let s=n*.155,a=(n%2?1:-1),Y=y-h*(1-s),X=x+dx*(1-s*.5),w=h*(.073+s*.14);
     line([[X,Y+.06*h],[X+a*w*.71,Y]],ink,.56);
     brush(X+a*w*.45,Y,w*(.69+r()*.63),.036*h+.48,.14*a,ink,.92);
     for(let i=0;i<6;i++)brush(X+a*w*(r()*1.72-.38),Y+h*(r()-.6)*.083,.6+.84*r(),.52+.44*r(),.3*a,i===0?'#ecbd67':ink,.75)
   }
 }
 function tower(x,y){
  c.save();c.translate(x,y);
  let ink='#334842';
  for(let k=0;k<5;k++){
   let a=12-1.23*k,b=-(k*10),w=a*1.84;
   blob([[-a,b],[a,b],[a,b-9],[-a,b-9]],'#a15b33');
   for(let j=-2;j<=2;j++){
    line([[j*a*.44,b],[j*a*.44,b-9]],ink,1.64);
    if(j<2)line([[j*a*.44+a*.22,b-.64],[j*a*.44+a*.22,b-6.4]],'#f5dd8b',1.2,.95)
   }
   let top=V.curve([-w,b-11],[-a*1.37,b-6,-a*.72,b-12,-a*.36,b-15],[a*.36,b-15],[a*.89,b-12,a*1.38,b-6,w,b-11],[1.49*a,b-6,-1.26*a,b-6,-w,b-11]);
   blob(top,ink);line(top.slice(0,top.length-6),'#61472a',1.22);
   line([[-a-1,b],[a+1,b]],ink,1.43)
  }
  line([[0,-53],[0,-71]],ink,1.06);for(let u of [56,59,63,68])dot(0,-u,1.21,ink);
  c.restore()
 }
 function paperMountains(layer){
  let img=createCanvas(2750,627),save=c;c=img.getContext('2d'); c.scale(1.08,1.08);c.translate(310,403);
  c.lineJoin=c.lineCap='round';
  const hue=layer===0?'#558584':layer===1?'#21656a':'#154850';
  function ridge(points,base,h,depth,ton,wood=1){
    let lo=points[0][0],hi=points.at(-1)[0],s=r()*50;
    const Y=(x)=>{let y=spline(points,x),f=clamp((base-y)*.049);
      return y+f*(2.31*sin(.105*x+s)+1.34*sin(.251*x-.32*s)+.89*cos(.68*x+1.53*s)+.35*cos(2.7*x+s)+1.33*sin(.043*x+s))};
    let pts=samples(Math.ceil((hi-lo)*1.15),q=>{let x=mix(lo,hi,q);return [x,Y(x)]});
    let g=c.createLinearGradient(0,base-h,0,base+2);
    for(let [a,col] of [[0,ton],[.33,hue],[.56,layer?'#518579c5':'#9bbcaba1'],[.84,'#c8c59e5a'],[1,'#ded5ac00']])g.addColorStop(a,col);
    const shape=[...pts,[hi,base+2],[lo,base+2]];
    blob(shape,g,depth);
    line(pts,hue,1.32,.39*depth);
    for(let j=0;j<5;j++)line(pts.map(([x,y])=>[x,y-r()*3.5]),ton,1.36,.048*depth);
    c.save();c.beginPath();for(let p of shape)c.lineTo(...p);c.closePath();c.clip();
    for(let n=0;n<(hi-lo)*.29;n++){
     let x=mix(lo,hi,r()),y=Y(x),q=(base-y)/h,l=(base-y)*(.27+.69*r()); if(q<.037)continue;
     let start=y+(l*.53)*(r()-.29),d=Math.max(-1,Math.min(1,(Y(x+15)-Y(x-15))*.03)),slip=d*l*(.28+r()*.68)+l*.11*cos(x*.038);
     let w=.5+r()**3*19;
     let p=samples(19,m=>[x+slip*m*m+3*m*sin(12*m+s+x)+m*(r()-.5)*3,start+m*l]);
     sizePath(p,d>0?'#082b38':(r()<.44?'#ffde89':'#e0eecc'),p.map((v,i)=>w*(1-i/20)*(.76+.62*r())),depth*(.08+.12*r())*clamp(q*1.51));
     if(n%2===0)line(p,r()<.74?'#113d3a':'#f0c971',.43+r()*.39,depth*.29*clamp(q))
    }
    for(let j=0;j<(hi-lo)*1.08;j++){
     let x=mix(lo,hi,r()),u=r()*r(),y=Y(x),k=clamp((base-y)*.054);
     brush(x,mix(y,base,u),.41+2*r()**2,.52+1.62*r()**2,r()*3,j%7?'#102928':'#f1be6e',depth*k*(.05+.46*r())*(1-u))
    }
    c.restore();
    if(wood>0)for(let j=0;j<(hi-lo)*.115*wood;j++){
     let x=mix(lo,hi,r()),y=Y(x);
     if(y>base-14||sin(x*.073+s)<-.31)continue;
     let hh=wood*(3.3+r()**2*11);
     tuft(x,y,hh,layer?'#1c4444':'#658777',j)
    }
    for(let j=0;j<pts.length-30;j+=51+Math.floor(42*r())){
      let seg=pts.slice(j,j+33+Math.floor(89*r()));
      if(seg[0][1]>base-3)continue;
      sizePath(seg,'#e2bc70',seg.map((p,i)=>.91*(.16+sin(pi*i/seg.length))),.76*depth)
    }
  }
  if(!layer){
   ridge([[-310,-74],[-100,-151],[-2,-130],[105,-222],[158,-192],[242,-138],[261,-85],[313,-61],[367,-20],[530,13],[607,-21],[744,-89],[795,-141],[844,-126],[923,-195],[1001,-157],[1030,-166],[1070,-132],[1142,-130],[1288,-77],[1401,-108],[1514,-134],[1630,-169],[1700,-231],[1766,-195],[1970,-241],[2185,-101]],12,239,.79,'#487f85',0)
  }else if(layer===1){
   ridge([[-310,-98],[-110,-128],[-9,-92],[74,-144],[99,-132],[142,-195],[167,-139],[190,-157],[222,-92],[238,-124],[268,-91],[283,-47],[315,-38],[362,9]],21,195,.9,'#184d64',.88);
   ridge([[638,13],[758,-19],[811,-83],[854,-107],[882,-72],[913,-78],[937,-48],[957,-63],[1067,-42],[1150,-72],[1203,-105],[1262,-84],[1320,-45],[1374,-49],[1456,-33],[1528,-60],[1684,-119],[1755,-144],[1936,-105],[2179,-181]],17,154,.83,'#27777a',.94);
   ridge([[970,33],[1073,-10],[1105,-41],[1141,-39],[1173,-77],[1211,-76],[1245,-46],[1301,-34],[1354,-10],[1442,36]],36,119,.9,'#17415d',1.03);
   tower(1188,-77);
   for(let j=0;j<12;j++)tuft(1166+r()*46,-73+r()*7,8+r()*15,'#103940',j)
  }else{
   ridge([[-285,-56],[-148,-78],[-117,-34],[5,-72],[67,-57],[117,-42],[136,-8],[164,-4],[220,28],[281,34]],66,154,.94,'#253d42',1.64);
   ridge([[1281,63],[1382,41],[1442,29],[1557,-9],[1632,-50],[1666,-31],[1754,-85],[1844,-77],[2051,-148],[2115,-91]],82,187,.98,'#225160',1.67);
   for(let [x,y,w]of [[-24,59,296],[1314,77,441],[1147,39,142],[842,34,126],[251,26,95]]){
    for(let j=0;j<25;j++){
     let a=y+j*1.9,l=x+r()*w;
     line([[l,a],[l+(w+x-l)*r(),a-1]],j%4?hue:'#b98d46',.49+r()*.85,.08+.51*(1-j/25))
    }
   }
  }
  for(let i=0;i<39;i++){
    let x=-210+r()*2410,y=-38+90*r();
    glow(x,y,174+r()*203,i%3?'#fff7df':'#f7dfae',.24+r()*.63,.034+.074*r(),.015*(r()-.5))
  }
  let flat=createCanvas(img.width,img.height);flat.getContext("2d").putImageData(c.getImageData(0,0,img.width,img.height),0,0);c=save;return flat
 }
 let layers=[];
 return (t,P)=>{
   const u=S(21.8,24,t),day=S(26.41,28.82,t),a=(.19*u+.81*day)*(1-S(30.36,31.34,t));
   if(a<.002)return;
   let near=P(495,0),ref=P(496,0),z=Math.hypot(near[0]-ref[0],near[1]-ref[1]);
   for(let j=0;j<3;j++){
    if(!layers[j])layers[j]=paperMountains(j);
    let h=[-244,-129,-36][j],[x,y]=P(-310,-403,h),[a1,b1]=P(-309,-403,h),[a2,b2]=P(-310,-402,h);
    alp(a*[.58,.85,.92][j],()=>{
      c.transform(a1-x,b1-y,a2-x,b2-y,x,y);
      c.drawImage(layers[j],0,0,2750/1.08,627/1.08)
    })
   }
   let coat=a*(.16+.83*day);
   alp(coat,()=>{
    for(let j=0;j<74;j++){
     let q=j*.7468,d=1+j%7,v=17+164*(.5+.5*sin(q*11)),x=-188+2105*(.5+.5*cos(q*37));
     let alpha=S(38,234,abs(x-470))*clamp(.23+.12*sin(2.35*t+j));
     let l=(29+d*12)*(.78+.23*cos(t+j)),y=v+1.05*sin(q+t*1.92);
     line([P(x,y),P(x+l*.29,y+.8),P(x+l,y)],j%3?'#316d6c':'#b57734',z*(.49+.09*d),alpha)
    }

    })
 }
})();

// A passage through gold-edged clouds. Mist is gently displaced, but
// its scrollwork remains on the same paper as the moon and ribbons.
const lunarBank=(()=>{
 const cloud=V.curve([-290,23],[-196,17,-180,27,-137,24],[-109,22,-124,8,-82,4],[-65,2,-51,10,-55,18],
   [-59,27,-91,27,-89,13],[-87,-6,-56,-19,-26,-9],[-34,-38,-10,-62,24,-59],[50,-58,63,-44,62,-31],
   [59,-5,15,-9,15,-27],[15,-46,52,-42,44,-26],[52,-42,70,-53,99,-46],[120,-43,129,-33,130,-19],
   [162,-31,197,-24,207,-6],[213,4,202,11,193,11],[173,11,172,-6,187,-6],[221,-5,216,19,265,16],
   [313,13,331,20,367,11]);
 const curl=V.curve([-198,38],[-123,28,-118,55,-43,23],[-12,7,-3,6,43,11],[113,21,104,-5,89,-6],
   [70,-7,66,9,83,5],[103,0,112,4,124,13],[151,29,147,43,272,29],[307,25,334,37,415,22]);
 const folio=[
   [192,-399,.61,1,.72],[670,-378,.72,1,.51],[930,-418,.47,1,.42],[784,112,.59,1,.58],[983,169,.91,-1,.47],
   [1228,-563,.68,-1,.39],[1230,52,.51,-1,.57],[1470,3,.7,1,.46],[1685,102,.48,1,.63],[1996,139,.79,-1,.39],
   [1858,-583,.94,1,.37],[1471,-636,.61,-1,.48],[2107,196,.63,1,.53],[2110,-602,.57,1,.48],
   [2321,-512,.98,-1,.45],[2407,210,.66,1,.61]
 ];
 const ink='#273745',ivory='#fff5df',gold='#f8d488';
 function fill(shape,hue){
  c.fillStyle=hue;c.beginPath();for(let p of shape)c.lineTo(...p);c.closePath();c.fill()
 }
 function crane(x,y,z,theta,phase){
  c.save();c.translate(x,y);c.scale(z,z);c.rotate(theta);
  for(let i=0;i<2;i++)line([[-6,1.75],[-32,5+i*2],[-57,8+4*i],[-61,9+i*4]],'#baa67a',.95);
  function wing(back){
    let sweep=sin(phase-.21*back),span=back?.73:1;
    c.save();c.scale(span,span);c.translate(back?5:0,0);
    let lift=-14-34*sweep-(back?10:0),reach=-12-55*sin(phase-.52)-(back?17:0);
    let backInk=back?'#a5b7bd':'#e3ddcd';
    let base=V.curve([9,0],[4,lift*.34,6,lift*.85,-14,lift],[-27,lift-4,-39,reach,-47,reach],
      [-35,reach*.62,-23,lift*.36,-11,3]);
    fill(base,backInk);
    for(let j=0;j<8;j++){
      let k=j/7,a=-13-2*k-9*k*k,b=lift*(.9-.81*k);
      let d=-52+26*k,e=reach*(1-.87*k)+sin(pi*k)*4;
      let p=V.curve([a,b],[a-7,b-3,d+8,e-5,d,e],[d+3,e+2,a-1,b+5,a,b]);
      fill(p,back?'#667e80':'#203141');
      line(p.slice(0,p.length*.5),backInk,.47,.77);
      let bridge=V.curve([7,0],[0,b*.58,-8,b-.75,a-6,b+(e-b)*.29],[a-2,b+5,0,0,7,0]);
      fill(bridge,back?backInk:ivory)
    }
    line(base.slice(0,Math.floor(base.length*.54)),ivory,.98,.88);
    c.restore()
  }
  wing(1);
  fill(V.curve([-28,3],[-18,-7,2,-7,16,-3],[9,8,-10,7,-28,3]),ivory);
  let neck=V.curve([0,-1],[16,5,23,-9,33,-12],[37,-14,41,-14,46,-14]);
  sizePath(neck,ivory,neck.map((_,i)=>3.8+4*(1-i/neck.length)**3));
  line(neck.slice(5),ink,1.41);
  dot(43,-14,3.63,ivory);dot(43,-16,1.76,'#c64126');dot(44,-14,.69,ink);
  fill([[46,-15],[62,-14.7],[46,-12.9]],gold);wing(0);
  c.restore()
 }
 return function(t,P){
  let night=S(30.39,31.53,t)*(1-S(38.57,39.24,t));
  if(night<.001)return;
  let p=P(500,-160),q=P(501,-160),z=Math.hypot(q[0]-p[0],q[1]-p[1]);
  for(let [i,[x,y,r,k,alpha]] of folio.entries()){
    let depth=-12;
    let u=S(30.61,31.72,t)*(1-S(38.32,39.19,t));
    let [a,b]=P(x+4*sin(.59*t+i),y+2*cos(t*.6+i),depth);
    if(a<-390||a>1670||b<-120||b>826)continue;
    let [d,e]=P(x+1,y,depth),[h,l]=P(x,y,depth),R=Math.hypot(d-h,e-l);
    alp(u*alpha,()=>{
      c.translate(a,b);c.rotate(Math.atan2(e-l,d-h));c.scale(k*r*R,r*R);
      glow(0,8,249,i%3?'#ffe7a6':'#acc9c0',.54,.168,.019);
      let body=V.curve([-261,25],[-55,6,-192,-12,-42,-7],[-14,-71,80,-53,121,-24],[203,-16,153,18,301,21],[266,49,-89,60,-261,25]);
      let g=c.createLinearGradient(0,-54,0,44);g.addColorStop(0,'#ffe1a852');g.addColorStop(.7,'#fff0cd8e');g.addColorStop(1,'#fff0cd00');
      fill(body,g);
      line(cloud,i%2?'#bc812e':gold,1.77,.9);line(curl,i%3?gold:'#976b34',1.51,.85);
      line(cloud.map(([x,y])=>[x*.98,y-5]),'#fff5df',1.22,.79);
      line(curl.map(([x,y])=>[x*.92,y+8]),'#ffedc6',1.58,.9)
    })
  }
  if(t<34.31){
    alp(S(30.56,31.72,t),()=>{
      let [x,y]=P(485,-162);
      for(let j=0;j<3;j++){
        let k=198+j*12.5,a=-3.34+.23*j+.018*t,d=2.47-.32*j;
        let pts=samples(128,s=>[x+z*k*cos(a+d*s),y+z*k*sin(a+d*s)]);
        sizePath(pts,gold,pts.map((p,j)=>.96*z*(.07+sin(pi*j/128))),.96)
      }
      for(let j=0;j<25;j++){
       let p=.2+j*2.39,v=j/25,d=197+78*v;
       let xx=485+d*sin(p)*1.04,yy=-162-d*cos(p);
       if(yy>-58)continue;
       let [a,b]=P(xx,yy);let e=.45+.32*cos(t*2.34+j);
       glow(a,b,11*z,gold,e*.38);
       alp(e,()=>{
        for(let m=0;m<4;m++){
         let f=p+.21*t+m*pi*.5,u=1.38*z*(1+.5*sin(6*j));
         dot(a+1.27*u*cos(f),b+1.27*u*sin(f),u,gold)
        }
       })
      }
    })
  }
  if(t<35.96){
    for(let j=0;j<2;j++){
      let k=t-31.01,pr=S(30.94,32.27,t-j*.31)*(1-S(34.76,35.72,t));
      if(pr<=.002)continue;
      let [x,y]=P(591+211*k-j*117,-187-81*k+j*64+3*cos(t*4.67+j*1.43),-47);
      alp(.91*pr,()=>crane(x,y,z*(j?.73:1.14),-.22-.057*sin(.91*k),t*4.47+j*1.32))
    }
  }
 }
})();

// The same drifting lotus fields are seen first in perspective and then
// from above. The fish follow measured curves, with a travelling spine wave.
const summerPond=(()=>{
 const pads=[
 [2214,-206,66,1,1],[2314,-224,37,2,0],[2415,385,116,3,0],[2496,340,65,4,0],
 [2579,-117,73,4,1],[2626,-163,45,3,0],[2694,-125,31,1,0],[2702,428,96,1,1],
 [2960,369,63,5,0],[2959,438,81,0,1],[2980,-440,169,2,0],[3048,-349,68,4,1],[2869,-511,82,3,0],
 [3178,329,123,0,1],[3294,304,57,5,0],[3322,250,36,2,0],[3094,55,65,1,0],
 [3200,-84,99,3,0],[3233,-32,57,1,1],[3131,-114,53,4,0],[3179,5,36,0,0],
 [3211,-405,105,4,0],[3340,-439,84,4,0],[3301,-399,66,1,1],[3370,-409,27,5,0],
 [3676,-511,81,5,1],[3785,-457,99,1,0],[3833,96,129,4,0],[3721,76,75,4,0],
 [3785,11,59,1,1],[3667,31,37,1,0],[3930,-32,54,2,0],[4118,11,131,0,1]
 ];
 const golden=V.route(V.curve([2440,57],[2553,49,2575,-113,2753,-125],[2906,-137,3024,-193,3138,-229],[3311,-253,3492,-458,3600,-279],[3645,-205,3700,-227,3756,-263]));
 const ink=V.route(V.curve([2233,220],[2387,204,2493,348,2719,302],[2907,273,3132,68,3280,86],[3485,104,3535,-137,3625,-69],[3663,-40,3597,11,3548,38]));
 function fill(pts,col,al=1){
  alp(al,()=>{c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();c.fillStyle=col;c.fill()})
 }
 function veil(u,v,t,spread=0){
   let paper=S(38.56,38.92,t)*(1-S(41.73,42.05,t));
   let scoop=S(41.90,42.22,t)*(1-S(44.20,44.49,t));
   let dist=(x,y,w,h)=>Math.max(0,Math.abs(u-x)-w-spread,Math.abs(v-y)-h-spread);
   let f=1-.94*paper*(1-S(2,89,dist(310,201,147,71)));
   return f*(1-.93*scoop*(1-S(11,116,dist(978,209,132,84))))
 }
 function pad(R,f,j,t,living){
   let n=sin(.883*t+2.1*j)*.04;
   c.save();c.scale(R/73,R/73);c.rotate(f+n);
   let blue=j%3===0,light=blue?'#659694':'#94a576',deep=blue?'#154853':'#216259';
   let pt=a=>{
    let d=68+3*cos(5*a+j)+2.1*sin(8*a+f)+1.71*cos(13*a+.7*j)+.73*sin(28*a+j);
    return [d*cos(a),d*sin(a)*(.79+.091*sin(j))]
   };
   let rim=samples(128,u=>pt(.39+u*5.72));
   let shape=[[0,0],...rim,[0,0]];
   let grad=c.createRadialGradient(0,0,1,0,0,74);
   grad.addColorStop(0,'#aeb480');grad.addColorStop(.35,light);grad.addColorStop(.89,deep);grad.addColorStop(1,light);
   fill(shape,grad,.72);line(rim,deep,1.07,.61);
   for(let k=0;k<16;k++){
     let a=.53+k*.35,[x,y]=pt(a);
     let main=V.curve([0,0],[x*.35,.45*y,x*.51,.78*y,x*.99,.99*y]);
     sizePath(main,k%3?'#fce4a3':'#c3d7b7',main.map((_,i)=>1.05*(1-i/main.length)),.62);
     if(k%2===0){
       let [u,v]=pt(a+.18);line([[x*.53,y*.58],[u*.95,v*.95]],'#d7dbb5',.58,.43)
     }
     let [m,b]=pt(a+.21);
     fill([[0,0],[x*.99,y*.97],[m*.95,b*.98]],k%3?'#0f414e':'#ffda7d',.082+.055*cos(1.27*j+k))
   }
   line(rim.slice(53,93),'#e1b567',1.41,.83);
   for(let k=0;k<6;k++){
     let x=33*cos(j*k+.34),y=25*sin(k*.53+j*2.8);
     dot(x,y,k?.98:2.5,'#dceadc');dot(x-.37,y-.6,.71,'#fff9dc')
   }
   dot(0,0,2.73,'#ebe1ae');c.restore();
   if(!living)return;
   c.save();c.translate(-R*.294,-R*.33);c.rotate(.22*j+n);c.scale(R/78,R/(68+16*sin(2.7*j)));
   glow(0,0,65,'#fff0c2',.54);
   for(let k=0;k<3;k++){
    let count=[9,7,5][k]-(j%3);
    for(let i=0;i<count;i++){
     let a=i*TAU/count+k*.37+.048*sin(4*i+j),l=(52-12*k)*(.953+.167*cos(j+2*i)+.047*sin(1.88*t+i+j));
     c.save();c.rotate(a);
     let p=V.curve([0,0],[-.31*l,-.38*l,-.42*l,-.64*l,.04*l,-l],[.32*l,-.67*l,.39*l,-.28*l,0,0]);
     let g=c.createLinearGradient(0,0,0,-l);
     g.addColorStop(0,'#e2aa6f');g.addColorStop(.3,'#fff4d4');g.addColorStop(.56,'#fff3df');g.addColorStop(1,j%3===1?'#d3a874':k===0?'#ab4250':'#de7865');
     fill(p,g,.98);line(p,j%3===1?'#baa769':'#bd5341',.72,.70);
     line([[0,-.34*l],[.04*l,-l]],'#c74844',.58,.48);c.restore()
    }
   }
   dot(0,0,6.8,'#d89337');
   for(let i=0;i<18;i++)dot((i%3===0?5:8)*cos(i*TAU/18),(i%3===0?5:8)*sin(i*TAU/18),1.37,'#ffe59b');
   c.restore()
 }
 function swim(t,P,track,j){
   let u=clamp((t-38.74-.36*j)/(6.5-.4*j));
   if(u<=0)return;
   let phase=5.94*t+3.38*j,len=track.L,z=j?.85:1;
   let h0=track.pos(u),h1=track.pos(u+.001);
   let ang=Math.atan2(h1[1]-h0[1],h1[0]-h0[0]);
   let [px,py]=P(...h0);
   if(px< -180||py< -180||px>1460||py>900)return;
   let k=pScale(P,...h0);c.save();c.globalAlpha*=veil(px,py,t,35);
   function pt(f,w=0){
    let v=u-f*z*97/len;
    let [x,y]=track.pos(v),[a,b]=track.pos(v+.002),d=Math.atan2(b-y,a-x);
    w=z*(w+sin(phase-f*5.46)*(1.32+13*f*f));
    return P(x-w*sin(d),y+w*cos(d),-3)
   }
   function both(a,b,f,col,opacity){
    let L=samples(31,q=>pt(mix(a,b,q),f(q,1)));
    let R=samples(31,q=>pt(mix(a,b,1-q),f(1-q,-1)));
    fill([...L,...R],col,opacity)
   }
   const red=j?'#254e54':'#b9482b',light=j?'#658482':'#ea9855';
   for(let side of [-1,1]){
     both(.27,.48,(q,s)=>side*(6+q*12)+s*5.25*sin(q*pi),light,.67);
     both(.62,1.01,(q,s)=>side*q*q*(7.2+.64*sin(phase))+s*(.62+5.81*sin(q*pi)),light,.79);
     line(samples(13,q=>pt(.62+.39*q,side*q*q*7.2)),red,.72*k,.68)
   }
   let bell=q=>10.4*sin(Math.min(.997,q**.58)*pi)**.78*(1-.44*q)+1.4;
   both(0,.76,(q,s)=>s*bell(q),red,.98);
   both(.04,.6,(q,s)=>.73+s*4.5*sin(q*pi),light,.92);
   for(let i=0;i<4;i++){
    let u=.12+i*.103;
    both(u,u+.079,(q,s)=>-2.2*cos(8*i)+s*5.62*sin(q*pi),'#fff5d8',i%2?.66:.94)
   }
   for(let sign of [-1,1])dot(...pt(.074,sign*4.83),1.21*k,'#20251f');
   for(let i=0;i<3;i++){
    let q=(.72*t+.33*i+.43*j)%1;
    let [x,y]=track.pos(clamp(u-q*117/len));
    let arc=samples(37,k=>P(x+(11+39*q)*cos(ang-.97+k*1.94),y+(11+39*q)*sin(ang-.97+k*1.94)));
    line(arc,'#638a7c',1.1*k,.53*(1-q)*S(0,.19,q))
   }
  c.restore()
 }
 return function(t,P){
   let f=S(38.61,39.81,t)*(1-S(44.14,45.29,t));if(f<.002)return;
   for(let [i,[x,y,R,a,b]] of pads.entries()){
     let s=pScale(P,x,y),[u,v]=P(x,y);
     if(s>3.29||u<-2*s*R||u>1280+2*s*R||v<-2*s*R||v>720+2*s*R)continue;
     let op=S(38.48,39.33,t-.0011*(x-2200))*(.675+.215*sin(i*2));
     op*=veil(u,v,t,.63*R*s)*(.865-.179*S(100,163,R));
     if(op<.003)continue;
     let [X,Y]=P(x+1,y),[m,n]=P(x,y+1);
     let grow=.84+.16*S(0,.55,op);
     alp(op*f,()=>{
      c.transform((X-u)*grow,(Y-v)*grow,(m-u)*grow,(n-v)*grow,u,v);
      glow(0,6,R*1.37,'#234b4a',.18,.84);
      let a0=R*(1.02+.07*sin(t*1.48+i*.77));
      line(samples(49,u=>[a0*1.14*cos(a+u*3.32),a0*sin(a+u*3.32)]),'#437873',1.15,.44);
      pad(R,a,i,t,b)
     })
   }
   alp(f*.89,()=>{swim(t,P,golden,0);swim(t,P,ink,1)})
 }
})();

function dayPaint(t,P,map=false){
 if(map)t=44.5;
 const night=map?0:dayNight(t),ivory='#f3ebd8',smoke='#2c2b29',lake='#5f787a',tea='#8a765c';
 const vermilion=rgb('#ad3026','#e66855',night),silver=rgb(smoke,ivory,night);
 const {sky,tracks,pools,poolLip}=daySheet;
 const project=pts=>pts.map(p=>P(p[0],p[1]));
 function scale(x,y){
   let [a,b]=P(x,y),[u,v]=P(x,y+1);return Math.hypot(u-a,v-b)
 }
 function visible(x,y,margin=180){
   if(map)return true;
   let [u,v]=P(x,y);margin*=scale(x,y);
   return u>=-margin&&u<1280+margin&&v>=-margin&&v<=720+margin
 }
 function local(x,y,fn){
   let [cx,cy]=P(x,y),[a,b]=P(x+1,y),[e,f]=P(x,y+1);
   c.save();c.transform(a-cx,b-cy,e-cx,f-cy,cx,cy);c.translate(-x,-y);
   fn();c.restore()
 }
 function ring(x,y,r,color,w,a=1,start=0,range=TAU){
   let pts=samples(Math.max(24,Math.round(range*21)),u=>P(x+r*cos(start+u*range),y+r*sin(start+u*range)));
   line(pts,color,w*scale(x,y),a)
 }
 function sparkle(x,y,r,col){
  c.beginPath();c.moveTo(x,y-r);
  c.quadraticCurveTo(x+.095*r,y-.095*r,x+.59*r,y);
  c.quadraticCurveTo(x+.095*r,y+.095*r,x,y+r);
  c.quadraticCurveTo(x-.095*r,y+.095*r,x-.59*r,y);
  c.quadraticCurveTo(x-.095*r,y-.095*r,x,y-r);c.fillStyle=col;c.fill()
 }
 // Stars gradually fall as snow. Each particle is based at a fixed world coordinate.
 if(!map){
  dayWash(t,P);
  if(t<31.65)riverMorning(t,P);
  if(t>30.3&&t<39.27&&typeof lunarBank==='function')lunarBank(t,P);
  if(t>38.26&&t<45.43&&typeof summerPond==='function')summerPond(t,P);
  if(night>.001){
   let snow=S(32.76,34.64,t),flow=(t-32.76)*snow;
   for(let i=0;i<sky.length;i++){
    let [x,y,an,r,h]=sky[i];
    x+=flow*(-6-11*h)+10*sin(.61*flow+an)*snow;
    y+=flow*(28+22*r+11*h);
    let [a,b]=P(x,y,12*h);
    if(a<-20||b<-20||a>1300||b>740)continue;
    let depth=dayBand(x,y);if(depth<-18)continue;
    let s=scale(x,y),z=r*s,alpha=night*S(-18,48,depth)*(.55+.22*cos((1.84+h)*t+an))*(1-.56*S(881,1044,a));
    if(i%19===0)alp(alpha,()=>sparkle(a,b,4*z,ivory));
    else if(i%11===0){
      alp(alpha,()=>{
        dot(a,b,z*1.2,ivory);
        if(snow>0)for(let j=0;j<3;j++){
         let u=j*pi/3+an+.38*flow,dx=cos(u)*z*5.4*snow,dy=sin(u)*z*5.4*snow;
         line([[a-dx,b-dy],[a+dx,b+dy]],ivory,s*.98)
        }
      })
    }else alp(alpha,()=>dot(a,b,z*(.84+.43*snow),ivory))
   }
  }
 }
 // Minute marks appear in the white held inside the seal. They have no
 // pen of their own and wash back out as the next lyric is sung.
 if(!map&&t>22.04&&t<27.96){
   let early=S(22.04,23.33,t)*(1-S(26.84,27.96,t));
   if(early>.001)local(485,-162,()=>alp(early*.157,()=>{c.beginPath();c.arc(485,-162,161.9,0,TAU);c.clip();c.drawImage(daySheet.sunPaper(),323,-324,324,324)}));
   let w=scale(485,-162);
   const pos=(x,y)=>P(485+x,-162+y);
   let fold=S(22.04,22.39,t)*(1-S(23.21,23.53,t));
   if(fold>.001){
    const crease=V.route(V.curve([-83,-12],[-8,35],[-1,40,1,40,8,35],[83,-12]));
    line(crease.trail(S(22.045,22.65,t)).map(p=>pos(...p)),tea,.95*w,.14*fold)
   }
   for(let j=0;j<3;j++){
     let age=t-23.66-.107*j;
     if(age<0||t>25.3)continue;
     let x=[81,99,48][j],len=[170,162,124][j];
     let ripple=samples(90,u=>pos(x-len*u*S(0,.53,age),-17+21*j+(5+j*.58)*sin(.96+j*.82+TAU*u*S(0,.53,age)*1.11)));
     line(ripple,'#5b8480',w,.15*S(0,.27,age)*(1-S(24.96,25.3,t)))
   }
 }
  if((map||t>26.8)&&visible(485,-162,650)){
   let warmth=map?1:S(26.8,28.46,t),mx=485,my=-162;
   let sun=map?.64:warmth*(1-S(30.32,30.99,t));
   let dusk=map?0:night;
   local(mx,my,()=>alp(warmth,()=>{
     if(!map){
       glow(mx,my,379,'#ffdda3',.21+.062*dusk);
       glow(mx,my,228,'#fff3d2',.22+.16*dusk)
     }
     // Warm orange, deep cinnabar, and wet parallel blooms in the paper.
     c.save();c.beginPath();c.arc(mx,my,161.9,0,TAU);c.clip();
     alp(map?.73:.875,()=>c.drawImage(daySheet.sunPaper(),mx-162,my-162,324,324));
     if(dusk>0){
       alp(dusk,()=>dot(mx,my,163,'#fcf6e7'));
       glow(mx,my+132,152,'#f8deae',dusk*.176,.45)
     }
     if(typeof tilePaper!=='undefined'){
       alp(map?.09:.119+.185*dusk,()=>{
        c.drawImage(tilePaper,0,-614.4,614.4,614.4);
        c.drawImage(tilePaper,614.4,-614.4,614.4,614.4)
       })
     }
     c.restore()
   }));
   // Dry-brush rays. The near end is split by a strip of bare xuan.
   if(sun>.001)local(mx,my,()=>{
    const spokes=[[-199,110],[-181,171],[-166,83],[-151,121],[-135,76],[-122,92],[-107,54],[-91,91],
      [-75,64],[-60,106],[-44,132],[-30,92],[-17,173],[-4,114],[11,129],[25,71],[34,104],[47,81],[59,111],[73,64],[-245,87],[-230,118],[-219,76],[-207,137]];
    for(let j=0;j<spokes.length;j++){
     let [ang,L]=spokes[j];
     let phase=map?1:S(27.18+.082*(j%5)+.016*j,28.62+.077*(j%4)+.038*j,t);
     if(!phase)continue;
     let a=ang*pi/180,off=178+5.3*cos(11.7*j),len=L*phase;
     let col=j%4===1?'#cd6738':j%3===1?'#dd9340':'#c78b31';
     let ww=map?2.27:(1.22+.29*sin(j*2.31)+.45*(j%4===1));
     const point=(f,v)=>{
       let d=off+len*f,q=v+.63*f*f*sin(4.3*j)+.12*sin(31*f+2*j);
       return [mx+cos(a)*d-sin(a)*q,my+sin(a)*d+cos(a)*q]
     };
     function barb(start,end,v,w,alpha){
       let n=28,l=samples(n,u=>{
        let f=mix(start,end,u),sw=w*(.87+.13*cos(u*34+j))*(1-u**1.29);
        return point(f,v+sw)
       }),r=samples(n,u=>point(mix(end,start,u),v-w*.41*u));
       alp(sun*phase*alpha,()=>{
        c.beginPath();c.moveTo(...l[0]);for(let p of l)c.lineTo(...p);
        for(let p of r)c.lineTo(...p);c.closePath();c.fillStyle=col;c.fill()
       })
     }
     barb(0,.875,0,ww,.78);barb(.20,1,-ww*.87,.58*ww,.67);
     barb(.10,.69,1.25*ww,.31*ww,.56);
     if(!map&&j%3!==0){
       let end=.95+.12*sin(1.26*j);
       line([point(end,0),point(end+.075,-.17)],col,.85,sun*phase*.67)
     }
    }
    // Fine strands on the morning cloud banks just above the pen.
    if(!map){
     const strands=[
       [672,-46,73,.87],[700,-37,45,.75],[852,-63,148,.93],
       [925,-71,56,.78],[1003,-44,127,.79],[1031,-50,45,.78],
       [219,-79,88,.94],[168,-71,63,.84]
     ];
     for(let [x,y,L,k] of strands){
       let p=S(27.32+Math.max(0,x-580)*.0038,28.47+Math.max(0,x-580)*.0038,t);
       if(p<=0)continue;
       let pts=V.curve([x,y],[x+L*.19,y+1.5,x+L*.38,y-4,x+L*.53,y-3.13],
        [x+L*.68,y-2.25,x+L*.82,y+1.06,x+L,y-2]);
       let path=V.route(pts);
       line(path.trail(p),'#b67e2c',1.31,sun*.65*k);
       line(path.trail(p*.48).map(([u,v])=>[u-4,v+1.74]),'#ffeed0',1.04,sun*.92)
     }
    }
   });
   // The reflected light belongs only to the rising sun. The night band
   // beneath the moon is clean blue pigment, free of horizontal marks.
   if(!map&&sun>.001)local(mx,my,()=>alp(sun,()=>{
     glow(mx,52,224,'#ed9441',.39,.36);
     glow(mx,46,157,'#ffca5d',.45,.56);
     glow(mx,68,108,'#ffe0ab',.52,.50);
     const sunTraces=[
       [-112,14,84,1.55],[-15,11,67,2.14],[72,12,21,.92],[-77,25,49,1.54],
       [-10,21,131,1.07],[-121,34,38,1.26],[-70,34,115,2.68],
       [67,38,31,1.25],[-84,48,70,1.57],[8,45,68,1.97],[-37,57,73,2.21],
       [46,59,31,1.04],[-66,69,41,.95],[-17,68,55,1.76],[-36,81,66,1.54],
       [1,88,48,.92],[-21,101,31,1.25],[-8,111,17,.71]
     ];
     for(let j=0;j<sunTraces.length;j++){
      let [x,y,L,w]=sunTraces[j],ph=1.83*(t-27)+1.1*j;
      let points=samples(25,u=>{
       let xx=mx+x+L*u+2.5*sin(ph),yy=y+sin(5.5*u+.66*j)*1.36+.42*sin(15*u+ph);
       return [xx,yy]
      });
      let opacity=(.88-.30*y/112)*(.83+.17*sin(ph+.81));
      line(points,j%4?'#c77d2d':'#c66225',w*.78,opacity);
      line(points.slice(7,21),'#fff3c9',w*.88,opacity*.94)
     }
   }))
 }
 // Moon-white isometric cube. Three equal projected axes and no floating lid.
 if((map||t>34.67)&&visible(1830,-136,265)){
   const t0=map?1:S(34.67,36.47,t),t1=map?1:S(35.34,36.92,t);
   let A=[1830,-237.6],B=[1954,-166],C=[1830,-94.4],D=[1706,-166];
   let E=[1954,-22.8],F=[1830,48.8],G=[1706,-22.8],M=[1768,-130.2],N=[1892,-201.8];
   let edge=(pts,u,al=1,w=1.15)=>{
      if(u<=0)return;
      let r=V.route(pts);
      line(project(r.trail(u)),silver,map?Math.max(.65,3.32*scale(1830,-166)):w*scale(1830,-166),al)
   };
   edge([D,A,B],t0);edge([D,C,B],t0);
   edge([D,G,F],t0,.96);edge([B,E,F],t1,.96);edge([C,F],t1,.89);
   // The under-ribbon passes around the left face, crosses the lid and
   // turns away. Thin stitched edges follow its folds on both vertical faces.
   const silk=rgb('#ad3026','#f7a58a',night),bind=map?1:S(35.62,36.98,t);
   const ribbon=(path,u,color,width,a)=>{
     if(u<=0)return;
     let band=V.route(path);
     line(project(band.trail(u)),color,map?Math.max(.62,3.45*scale(...M)):width*scale(...M),a)
   };
   const left=V.curve(N,[1771,-131.93],[1768,-130.2,1768,-129.8,1768,-125.4],[1768,13]);
   ribbon(left,bind,silk,2.38,.95);
   if(!map){
     ribbon(left.map(([x,y])=>[x-4.2,y-2.43]),bind,ivory,.81,.78*night);
     ribbon(left.map(([x,y])=>[x+4.2,y+2.43]),bind,ivory,.81,.78*night);
     const right=V.curve([1768,-201.8],[1888,-132.5],[1891,-130.8,1892,-129.4,1892,-125.6],[1892,13]);
     let b=S(35.77,37.62,t);
     for(let side of [-1,1]){
       ribbon(right.map(([x,y])=>[x+side*4.1,y-side*2.35]),b,ivory,.81,.78*night)
     }
   }
   // Two folded tails under the loops, cut diagonally.
   let tail=map?1:S(36.33,37.05,t);
   ribbon(V.curve([1830,-166],[1826,-154,1808,-145,1807,-130],[1815,-137],[1817,-131],[1819,-146,1829,-153,1830,-166]),tail,silk,1.23,.94);
   ribbon(V.curve([1830,-166],[1849,-168,1867,-158,1879,-168],[1874,-159],[1879,-155],[1855,-148,1845,-166,1830,-166]),tail,silk,1.16,.89);
   if(!map&&t>36.03)glow(...P(1830,-166),66*scale(1830,-166),'#ffce87',.12*S(36.03,36.78,t))
 }
 // All 56 watercolours rise out of their own concentric ripples.
 if(t>=37.85||map){
  for(let i=0;i<pools.length;i++){
    let [x,y,R,type,start,an,col]=pools[i];
    if(map&&(abs(y)>385||i%2===0||x>3620))continue;
    let phase=t-start;
    let distant=S(2930,3260,x),linger=map?0:distant*(1-S(43.33+.38*cos(an),45.43+.47*sin(an),t));
    if(!map&&(phase<=0||(phase>=2.05&&linger<.003)))continue;
    if(!visible(x,y,196))continue;
    let s=scale(x,y),strong=map?.89:S(0,.24,phase)*(1-S(1.19,2.05,phase));
    let alpha=(strong+(1-strong)*linger*.376*S(.46,1.61,phase))*(map?1:.81);
    for(let j=0;j<2;j++){
      let q=map?.42:clamp((phase-j*.15)/(2.05-j*.15));
      let r=R*(.38+.48*j+1.09*q+.27*S(1.86,4.37,phase)*linger);
      let af=map?1:S(0,.17,q);
      ring(x,y,r,col,map?2.1:1.46,alpha*af*(j?.53:.45));
      if(i%3!==0&&j===0)ring(x,y,r+3.15,col,map?1.67:1.04,alpha*af*.31,an,1.94)
    }
    let show=map?1:S(.16,.48,phase)*(1-S(1.19,1.83,phase));
    if(show<=.001)continue;
    let lift=map?0:(27+R*.43)*S(.17,1.10,phase),w=map?2.55:1.72;
    // Project the drawing and its height independently. Nearer marks rise faster.
    let r=R*.71;
    let pt=([u,v])=>P(x+u*r,y+(v-.19)*r-(map?0:lift*.24),lift-v*r*.41);
    let stroke=(arr,k=1,a=1)=>line(arr.map(pt),col,w*k*s,a),mark=(u,v,size)=>dot(...pt([u,v]),size*s,col);
    alp((map?.89:.55+.03*sin(an))*show,()=>{
     if(type===0){
       for(let j=0;j<6;j++){
        let a=j*TAU/6+.22*an,dx=cos(a),dy=sin(a);
        let f=(m,n)=>[m*dx-n*dy,n*dx+m*dy];
        stroke([[0,0],[dx,dy]],1.11);
        stroke([f(.83,.19),f(.58,0),f(.83,-.19)]);
        stroke([f(.39,.15),f(.25,0),f(.39,-.15)],.80)
       }
     }else if(type===1){
       stroke(V.curve([17,-93],[-90,-76,-99,68,2,86],[47,95,84,59,90,36],[13,81,-71,-30,17,-93]).map(([x,y])=>[.01*x,.01*y]),1.02);
       mark(.72,-.64,1.48)
     }else if(type===2){
       stroke([[-1.12,.56],[-.65,.05],[-.48,.12],[-.19,-.38],[.13,-1.02],[.42,-.5],[.39,-.42],[.83,.28],[1.05,.42]],1.13);
       stroke([[-.45,.43],[-.08,-.14],[.13,-1.02]],.74,.83);
       stroke([[-.89,.69],[.17,.69]],.93);mark(-.77,-.61,2.29)
     }else if(type===3){
       stroke([[-1,-.18],[-.49,.54],[.56,.54],[1.05,-.2],[-.49,.54]],1.04);
       stroke([[-1,-.18],[.25,.28]],.93);stroke([[-.46,-.04],[.18,-.73],[.55,-.03]],1);
       stroke([[-.31,.81],[.57,.81]],.84,.79)
     }else if(type===4){
       stroke([[-.91,.91],[-.52,.28],[-.23,.13],[.19,-.39],[.49,-.47],[.77,-.93]],1.16);
       stroke([[-.23,.13],[-.31,-.49],[-.58,-.75]],.9);
       stroke([[.19,-.39],[.51,-.03],[.91,-.13]],.82);
       for(let [bx,by] of [[.85,-.99],[-.58,-.75],[.94,-.15]]){
         for(let j=0;j<5;j++)mark(bx+.093*cos(j*TAU/5),by+.093*sin(j*TAU/5),1.85)
       }
     }else{
       stroke([[0,-.90],[.14,-.12],[.66,0],[.14,.12],[0,.90],[-.14,.12],[-.66,0],[-.14,-.12],[0,-.90]],1);
       mark(-.66,-.65,1.34);mark(.78,.43,1.68)
     }
    })
  }
 }
 // A quiet ink bead at the heart of a circular scoop, viewed from above.
 // The chosen water and its concentric ripples remain on the paper.
 if((map||t>40.26)&&visible(3500,-192,223)){
   let x=3500,y=-192,level=map?1:S(40.26,41.54,t),s=scale(x,y);
   let wet=map?1:S(42.52,43.47,t);
   for(let j=0;j<3;j++){
    let r=[76,102,134][j],birth=map?1:S(40.29+.26*j,41.92+.26*j,t);
    let rr=r*birth;
    if(rr<1)continue;
    ring(x,y,rr,lake,map?3.1:1.19,(.45-.092*j)*birth*(1-.31*wet));
    ring(x,y,rr+2.3,lake,map?2:1.09,.25*birth,.43+j*1.14,1.7);
    ring(x,y,rr-1.8,tea,map?2:1.05,.22*birth,3.98-j*.51,1.36)
   }
   if(!map&&t<43.86){
     for(let j=0;j<2;j++){
       let p=((t-40.25)*.69+.5*j)%1,alpha=level*S(.0,.23,p)*(1-S(.29,1,p))*(1-S(42.91,43.86,t));
       ring(x,y,12+p*160,lake,1.31,alpha*.52)
     }
   }
   if(wet>0)local(x,y,()=>alp(wet,()=>{
    c.beginPath();c.moveTo(...poolLip[0]);
    for(let p of poolLip.slice(1))c.lineTo(...p);
    c.closePath();c.clip();
    let wash=c.createRadialGradient(x-4,y-3,4,x,y,53);
    wash.addColorStop(0,'#c3dedb');wash.addColorStop(.62,'#8ab5b5');
    wash.addColorStop(.91,'#628e93');wash.addColorStop(1,'#9abcb7');
    alp(.24,()=>dot(x,y,57,wash));
   }));
   let nucleus=map?1:S(42.18,43.35,t);
   if(nucleus>0){
     for(let j=0;j<2;j++){
       let rad=(16.5+14.8*j)*nucleus;
       ring(x,y,rad,lake,map?2.68:.94,nucleus*(j?.67:.77));
       ring(x,y,rad+1.8,'#a37a3e',map?1.88:.84,nucleus*.58,3.27-1.62*j,1.93);
     }
     let radius=map?10.2:7.32;
     glow(...P(x,y),16*s,'#423827',.12*nucleus);
     dot(...P(x,y),radius*s*nucleus,smoke);
     if(!map&&nucleus>.32){
      dot(...P(x-2.6,y-2.7),1.21*s*nucleus,'#f9ecc6');
      ring(x,y,8.89*nucleus,'#c7933b',.74,nucleus*.87,.91,1.68)
     }
   }
 }

 // Stroke width is measured on the sheet, never cancelled against camera zoom.
 // The same centreline samples are reused for every reveal and the full scroll.
 function thread(track,f,idx,from=0){
   if(f<=from)return;
   let arr=track.trail(f,from),pts=[arr[0]];
   if(arr.length<2)return;
   for(let i=1;i<arr.length;i++){
     let [u,v]=arr[i-1],[x,y]=arr[i],n=Math.ceil(Math.hypot(x-u,y-v)/4.8);
     for(let j=1;j<=n;j++)pts.push([mix(u,x,j/n),mix(v,y,j/n)])
   }
   if(pts.length<2)return;
   let width=map?5.5:[3.2,3.1,3.1,3.1,2.84,3.02,3.1,3.1,3.1,3.07,3.1][idx];
   let sides=[[],[]],inFrame=false;
   for(let i=0;i<pts.length;i++){
     let [x,y]=pts[i],[ax,ay]=pts[Math.max(0,i-1)],[bx,by]=pts[Math.min(i+1,pts.length-1)];
     let dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1;
     let press=1+.036*sin(.021*x+.017*y)+.024*sin(.057*x-.012*y),hw=press*width*.5/l;
     let a=P(x-hw*dy,y+hw*dx),b=P(x+hw*dy,y-hw*dx);
     if(a[0]>-55&&a[0]<1335&&a[1]>-55&&a[1]<775)inFrame=true;
     sides[0].push(a);sides[1].push(b)
   }
   if(!map&&!inFrame)return;
   if(map&&scale(...pts[0])<.22){line(project(pts),vermilion,idx===0?.81:1.17,.96);return}
   c.beginPath();c.moveTo(...sides[0][0]);for(let p of sides[0])c.lineTo(...p);
   for(let i=pts.length-1;i>=0;i--)c.lineTo(...sides[1][i]);
   c.closePath();c.fillStyle=vermilion;c.fill();
   for(let [x,y] of [pts[0],pts.at(-1)])dot(...P(x,y),.499*width*scale(x,y),vermilion)
 }
 for(let j=0;j<tracks.length;j++){
   let s=tracks[j];
   if(t<s.a)break;
   let f=dayPhase(t,s);
   if(j===0){
     for(let m=0;m<32;m++){
      let lo=m?(m+.135)/32:0,hi=m===31?1:(m+.79)/32;
      if(f<=lo)break;
      thread(s.r,Math.min(f,hi),j,lo)
     }
   }else thread(s.r,f,j)
 }
 return dayTip(t)
}

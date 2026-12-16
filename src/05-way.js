/* Water, snow, and malachite. Static dry-brush washes live in separate
   depth planes; each texture is laid down once, even on random access. */
const riverScroll=(()=>{
 const memory=new Map();
 let seed=1;
 const R=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const bell=(x,v=1)=>Math.exp(-x*x*v);
 function path(color,data){
  c.beginPath();c.moveTo(...data[0]);
  for(let p of data.slice(1))p.length===2?c.lineTo(...p):p.length===4?c.quadraticCurveTo(...p):c.bezierCurveTo(...p);
  c.fillStyle=color;c.fill()
 }
 function lay(P,name,h,x,y,w,d,r,a,paint){
  if(a<=.001)return;
  if(!memory.has(name)){
    seed=31471+name.length*217;
    let im=createCanvas(Math.ceil(w*r),Math.ceil(d*r)),prev=c;
    try{
      c=im.getContext('2d');c.lineJoin=c.lineCap='round';c.scale(r,r);c.translate(-x,-y);paint();
    }finally{c=prev}
    memory.set(name,im)
  }
  const [X,Y]=P(x,y,h),[u,v]=P(x+1,y,h),[l,m]=P(x,y+1,h);
  alp(a,()=>{c.transform(u-X,v-Y,l-X,m-Y,X,Y);c.drawImage(memory.get(name),0,0,w,d)})
 }
 function kite(x,y,i,t,k){
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(.09*sin(3*t+i));
  const w=sin(t*6.1+i*4.1);
  path('#384c50',[[-8,0],[-18,-4-13*w,-22,-4-18*w,-42,1-23*w],[-24,-2-10*w,-14,4,-5,3]]);
  path('#36464a',[[-15,1],[-9,-2,6,-1,10,-3],[15,-5,19,-6,21,-4],[29,-4],[21,-2],[17,-3,12,1,5,1],[0,6,-7,5,-15,3],[-29,5],[-21,2]]);
  path('#b04032',[[14,-4],[18,-7,21,-4],[16,-4]]);
  path('#425452',[[-9,3],[-1,-19*w,9,-28*w,32,-21*w],[12,-20*w,7,-10*w,0,4]]);
  path('#fdf1d8',[[-6,1],[-2,-9*w,5,-22*w,18,-22*w],[5,-14*w,8,-5*w,-3,3]]);
  c.restore()
 }
 function sea(t,shift=0){
  const u=t-65.7;
  glow(539,199,118,'#feb14b',.35);
  alp(.8,()=>dot(539,193-u*2,29,'#e99a57'));
  glow(547,222,163,'#fff4cf',.89,.29);
  for(let l=0;l<3;l++){
    const col=['#779496','#60848a','#3b6269'][l];
    const ridge=samples(364,v=>{
      let x=v*1660-190,q=x+.8*u*(l+1)+(1-l)*shift*.41,f=(1-S(70+l*23,645-l*141,q))+.59*S(884+l*132,1290,q);
      return [x,239-f*(48-l*11+17*sin(.029*q+l)+12*sin(.061*q+l*5)+4*sin(.172*q)+2*cos(.21*q+l))]
    });
    let g=c.createLinearGradient(0,164,0,239);
    g.addColorStop(0,col+'a1');g.addColorStop(.86,col+'44');g.addColorStop(1,col+'11');
    path(g,[[0,238],...ridge,[1280,238]]);
    line(ridge,'#51767b',.79,.27);
  }
  for(let i=0;i<44;i++){
    let v=i/44,xx=538+sin(2.27*i)*(13+v*61),yy=239+227*v*v+1.92*sin(t*4+8*i),w=(12+26*v)*(1.08+.68*cos(i));
    line([[xx-w,yy],[xx+w,yy-.6]],i%2?'#feebac':'#fffaf0',1+v,.65+.27*sin(t*2+12*i));
  }
  c.save();c.translate(249+shift*1.61+u*8,278+.81*sin(4*t));c.scale(1+.1*u,1+.1*u);c.rotate(.019*sin(t*2.82));
  for(let i=1;i<25;i++){
    let x=-53*sin(i*9.28)-i*.74,w=(1-i/28)*27;
    line([[x-w,i*1.76],[x+w,i*1.76]],'#315256',1.4,.28*(1-i/26))
  }
  c.globalAlpha*=.86;
  path('#3e5050',[[-51,-9],[-6,-1,55,-14],[40,-1],[32,1],[-35,0]]);
  path('#67716a',[[-24,-6],[-20,-14],[-5,-14],[0,-5]]);
  line([[-50,-11],[-28,-7],[26,-9],[55,-15]],'#d1a866',1.37);
  for(let k=0;k<2;k++){
    c.save();c.translate(k?29:5,-8);c.scale(k?.61:1,k?.61:1);
    line([[0,1],[0,-89]],'#495151',1.58);
    path(k?'#e1c28e':'#be7750',[[4,-79],[-8,-80,-26,-73,-32,-59],[-41,-38,-32,-20,-31,-6],[6,-9],[15,-26,9,-66,4,-79]]);
    for(let i=0;i<=6;i++){
      let y=-9-i*10.4;
      line([[-32-4*sin(i*.71)+8*S(4,6,i),y+3],[7+2*sin(i*.7),y-1]],'#594634',.88,.72)
    }
    line([[-35,0],[0,-85],[20,-1]],'#575449',.6,.9);
    c.restore()
  }
  c.restore();
  for(let i=0;i<4;i++)kite(281+shift*.79+u*129-i*52,105+i*17+17*sin(2.11*u+i*.36),i,t,.33+.24*(i===1)+.18*(i===0))
 }
 // The pine's flattened needle pads get their own serrated brush edge.
 function pine(x,y,h,winter=false){
  const bark=winter?'#4f6064':'#304d46';
  c.save();c.translate(x,y);c.scale(h/60,h/60);
  let flip=R()>.5?-1:1;c.scale(flip,1);
  const trunk=[[0,0],[-4,-14],[1,-22],[2,-40],[10,-55]];
  sizePath(trunk,bark,[3.7,3,2.56,2,1]);
  for(let i=0;i<6;i++){
    let j=i%2?-1:1,xx=4+i+15*j*(1-i*.101),yy=-21-i*6;
    line([[i,-15-7.2*i],[xx-5*j,yy+2],[xx+2*j,yy-4]],bark,1.35);
    for(let k=0;k<23;k++){
      let dx=R()*22-11,dy=R()*4+dx*dx*.038;
      line([[xx+dx*.65,yy-3+dy],[xx+dx,yy-9+dy+2*R()]],k%3?bark:'#637867',1.4+R()*1.36,.82);
      if(winter&&k%2)dot(xx+dx,yy-9+dy,2.14,'#fdf8ed')
    }
  }
  c.restore()
 }
 function roof(x,y,s,snow){
  c.save();c.translate(x,y);c.scale(s,s);
  path('#e9dfbd',[[-32,0],[-32,-21],[32,-21],[32,0]]);
  for(let i=-3;i<=3;i++){
    c.fillStyle='#665245';c.fillRect(i*9.7-1,-19,2,19);
    if(!i||i===-2||i===2){c.fillStyle='#614a39';c.fillRect(i*9.7-4,-16,8,15);c.fillStyle='#f2bd6d';c.fillRect(i*9.7-3,-13,6,7)}
  }
  line([[-37,0],[38,0]],'#5b5449',2);
  for(let k=0;k<(snow?1:2);k++){
    c.save();c.translate(0,-18-k*16);c.scale(1-.19*k,1);
    path('#384b50',[[-49,-10],[-39,-2,-29,-13,-19,-18],[17,-18],[24,-14,34,-3,49,-10],[41,4,-38,4,-49,-10]]);
    line([[-23,-20],[-18,-17],[18,-17],[23,-20]],'#384b50',2.05);
    for(let i=-8;i<=8;i++){
      line([[i*2.3,-16],[i*5,-1-.08*i*i]],snow?'#f4f4eb':'#acac93',snow?3.41:.69,snow?.77:.61)
    }
    line([[-47,-8],[-35,-4],[0,-1],[35,-4],[47,-8]],snow?'#f7f8f1':'#e9cc87',1.84);
    c.restore()
  }
  c.restore()
 }
 // Fractured crests, mineral washes, then hemp-fibre strokes on the damp face.
 function peak(x,y,w,h,i,kind,alpha,trees=0){
  let snow=kind==='snow',pale=kind==='mist',dark=kind==='near';
  let co=snow?['#e1e8e6','#698793','#819ba5','#d7ded7']:pale?['#6594a3','#638f9b','#9dbaa8','#e3dac2']:dark?['#2c6564','#26756f','#718b61','#cab679']:['#286281','#388785','#85a775','#cebd7f'];
  let angle=.36*sin(i*21.2),flat=.89+.24*sin(i*1.74),gap=R()*13;
  const roofline=u=>{
   let v=Math.abs(u),theta=u*3.14+gap;
   let rock=.081*sin(theta*3+i)+.062*cos(theta*5.62)+.03*sin(9.6*theta+3)+.017*sin(19*theta+i)+.011*sin(37*theta)+.004*sin(86*theta);
   let shape=(1-v**(.89+flat*.54))**(1.91-.6*sin(i*4.4));
   return [x+w*u+angle*w*shape,y-h*(shape+rock*(.52+.48*shape)*sin((1-v)*pi*.61))]
  };
  const ridge=samples(420,u=>roofline(u*2-1));
  alp(alpha,()=>{
    let g=c.createLinearGradient(x,y-h*1.02,x,y+8);
    for(let [k,u] of [0,.25,.58,.87].entries())g.addColorStop(u,co[k]+(k<2?'eb':k===2?'b9':'64'));
    g.addColorStop(1,co[3]+'00');
    path(g,ridge);
    c.save();c.clip();
    function shade(col){
      let a=c.createLinearGradient(0,y-h,0,y);
      a.addColorStop(0,col);a.addColorStop(.67,col+'d0');a.addColorStop(.95,col+'16');a.addColorStop(1,col+'00');
      return a
    }
    const washes=[shade(snow?'#fffef9':'#faf2a8'),shade(snow?'#425e6c':'#0e4d56')];
    for(let k=0;k<30;k++){
      let u=R()*1.73-.865,[X,Y]=roofline(u),width=w*(.023+.105*R()),slope=(u*.44-angle*.84)*w;
      let f=R(),v=y-Y;
      let area=samples(19,j=>[X+j*slope+sin(j*10+k)*width*.21,Y+v*j]);
      let back=samples(19,j=>[X+(1-j)*(slope+width*1.1)+width*.83*cos(5.9*j+k),y-v*j]);
      alp(.032+.158*R(),()=>path(washes[f<.38?0:1],[...area,...back]))
    }
    for(let k=0;k<267;k++){
      let u=(R()-.5)*1.91,[X,Y]=roofline(u),a=R(),d=(y-Y)*(.16+R()*.73),width=.37+1.27*R();
      let start=R()**2*.32,slope=(u*.59-angle*.72)*w*(.38+.42*R());
      let f=R(),p=samples(24,j=>{
        let v=start+j*.93;
        return [X+slope*v**1.25+w*(.029*sin(5*v+u*8)+.007*sin(v*19+k)+.002*(R()-.5))*v**.34,Y+d*v]
      });
      sizePath(p,washes[a<.43?0:1],p.map((_,i)=>width*(1-i/24)*(.44+R())),.13+f*.46)
    }
    c.restore();
    line(ridge,shade(snow?'#fefaf0':'#244f5c'),snow?3.5:1.3,snow?.92:.81);
    if(!snow)line(ridge.map(([x,y])=>[x,y+1.72]),shade('#f4d589'),1.24,.94);
    for(let j=0;j<345;j++){
      let u=R()*1.72-.86,[X,Y]=roofline(u);
      if(sin(14*u+i)+sin(55*u)<.39)continue;
      c.save();c.translate(X,Y+R()*8-1);c.scale(1.68,.92);
      dot(0,0,.45+R()*1.28,snow?'#415a65':j%6===0?'#c8af59':'#214f4b');c.restore()
    }
    for(let k=0;k<trees;k++){
      let u=.48*sin(14*k+6*i)+.045*R(),[X,Y]=roofline(u);
      pine(X,Y+6,13+R()*26,snow)
    }
    glow(x,y-7,w*1.15,'#fff9e8',.78,.112)
  })
 }
 function village(){
  for(let side of [1,-1]){
   c.save();c.translate(side>0?2900:1953,side>0?-142:-86);c.scale(side,1);
   let shore=samples(120,u=>[-340+1160*u,6-(73*S(0,.54,u)+15*sin(18*u)*S(0,.22,u)+6*sin(44*u))*(1-S(.78,1,u))]);
   let bank=c.createLinearGradient(0,-51,0,20);
   bank.addColorStop(0,'#69848e');bank.addColorStop(.69,'#93a3a9ab');bank.addColorStop(1,'#91a4a800');
   path(bank,[[820,24],[-340,9],...shore]);
   line(shore,'#fdfaf0',11,.93);
   for(let j=0;j<28;j++){
    let [x,y]=shore[10+Math.floor(94*R())];pine(x,y+5,16+78*R(),true)
   }
   if(side===1){
     roof(91,-36,1.32,true);roof(149,-25,.72,true);roof(8,-12,1.76,true);roof(-56,0,.84,true);
     pine(42,-2,83,true);pine(79,0,99,true);pine(-118,-4,70,true)
   }else{
     roof(-111,-2,1.28,true);roof(-161,4,.95,true);roof(206,-11,1.68,true);
     pine(177,-10,89,true);pine(-211,1,64,true)
   }
   glow(100,16,459,'#faf6e7',.95,.08);
   for(let i=0;i<50;i++){
    let x=-267+R()*960,y=15+R()**2*115;
    line([[x,y],[x+R()*120,y]],i%3?'#546d72':'#faf8ed',.51+R()*1.29,.68)
   }
   c.restore()
  }
 }
 function snowland(t,P){
   const entry=S(67.39,68.61,t),leave=1-S(87.1,89.84,t);
   if(!entry||!leave)return;
   const a=entry*leave;
   glow(680,272,979,'#86aebc',a*.44,.84);
   glow(647,526,869,'#fcf9ec',a*.97,.33);
   lay(P,'high pass',-1170,350,-1350,4590,1830,1,a*.61,()=>{
     for(let [i,[x,y,w,h]] of [[1320,-319,693,609],[1850,-304,552,565],[2120,-310,434,340],[2690,-353,600,204],[3210,-280,561,533],[3680,-253,600,612],[4330,-267,541,535]].entries())peak(x,y,w,h,i+6,'snow',.76);
   });
   lay(P,'frost',-657,575,-990,4100,1600,1.22,a*.70,()=>{
     for(let [i,[x,y,w,h]] of [[1290,-10,565,485],[1615,-38,417,381],[1876,-71,504,246],[3194,-112,590,353],[3567,-94,612,456],[3874,-24,504,491]].entries())peak(x,y,w,h,i+1,'snow',.81,8);
     village()
   });
   let [x,y]=P(2710,-637,-1520);
   glow(x,y,591,'#fffcec',a*.81,.40);
   glow(x,y-156,319,'#e9b9a3',a*S(73,79,t)*.44,.59)
 }
 function green(t,P){
  let a=S(87.34,89.21,t)*(1-S(94.9,96.85,t));if(a<.001)return;
  glow(550,458,901,'#86b6b2',.39*a,.59);
  glow(596,112,745,'#ffe7ad',.37*a,.39);
  lay(P,'far isle',-918,1500,-830,4960,1800,.86,.72*a,()=>{
    let list=[[2280,272,607,340],[2697,281,552,499],[3165,257,665,451],[3484,240,589,363],[3950,200,494,410],[4272,165,425,429],[4630,197,467,352],[5070,216,780,463],[5523,200,575,473]];
    for(let [i,p] of list.entries())peak(...p,i+24,'mist',.79);
  });
  lay(P,'cliffs',-292,1860,-718,4430,1850,1.17,.89*a,()=>{
   for(let [i,p] of [[2640,350,561,285],[3040,362,561,410],[3449,364,472,280],[3821,321,485,455],[4100,313,342,444],[4320,300,373,352],[4590,283,365,302],[5140,230,471,351],[5326,250,495,419]].entries())peak(...p,i+32,'jade',.78,8);
   for(let i=0;i<14;i++){
      const x=3833+i*1.27;
      line(V.curve([x+7,21+R()*2],[x-8,42,x-15,66,x-17,105],[x-21,177,x-76,141,x-56,252]),i%5?'#fffcef':'#8cbab5',.83+1.5*R(),.72)
   }
   path('#487668',[[3800,37],[3822,17],[3847,22],[3830,24],[3811,38]]);
   path('#486f69',[[3842,47],[3854,16],[3879,9],[3855,25]]);
   pine(3866,20,29,false);pine(3859,23,23,false);
   glow(3844,22,104,'#fdfae8',.55,.14);
   glow(3786,237,137,'#fff9e8',.95,.57);
   for(let j=0;j<53;j++){
     let x=3000+R()*2230,y=280+R()*229;
     line([[x,y],[x+47+97*R(),y-.8]],j%3?'#326b74':'#ffffe9',.81+R(),.39)
   }
  });
  lay(P,'bank',-54,1880,-440,4210,1770,1.36,.95*a,()=>{
    for(let [i,p] of [[2791,590,585,438],[3216,569,422,305],[3477,572,475,249],[4082,475,479,307],[4460,510,419,370],[4905,437,336,309],[5270,487,425,423]].entries())peak(...p,i+50,'near',.92,11);
    path('#375855',[[3294,378],[3342,361],[3399,358],[3438,422],[3349,380]]);
    roof(3352,366,.89,false);
    for(let j=0;j<8;j++)pine(3420+j*8,385-16*R(),47+R()*54);
    path('#416452',[[4427,240],[4474,226],[4505,230],[4549,247],[4473,253]]);
    roof(4475,233,.76,false);
    for(let j=0;j<9;j++)pine(4540+j*6,249+R()*13,58+R()*47)
  });
  for(let j=0;j<9;j++){
   let [x,y]=P(3030+j*276+22*sin(t*1.43+j),297-69*sin(j*2.1),-122);
   glow(x,y,371,'#fffbef',a*.86,.088,-.042*cos(j))
  }
  const clear=S(89.58,89.90,t)*(1-S(92.60,92.99,t));
  glow(776,150,458,'#fff8e5',.7*clear,.26)
 }
 return {sea,snowland,green,path}
})();

/* White-eyes. Feet follow measured twigs; the two returns to the bough
   include a short hop, a glance and a shared take-off. */
function plumPair(t,P,z){
 const {path}=riverScroll;
 const twig=V.curve([2580,-631],[2600,-632,2616,-644,2632,-645],[2654,-645,2670,-642,2692,-652]);
 const fork=V.route(twig);
 const open=S(74.44,75.16,t);
 const p=mapped(P,fork.trail(open));
 sizePath(p,'#413a30',p.map((_,i)=>z*(2.84-1.17*i/p.length)),.98);
 const sprig=V.curve([2692,-652],[2722,-658,2764,-663,2782,-660]);
 const p2=mapped(P,V.route(sprig).trail(S(75.88,76.32,t)));
 sizePath(p2,'#413a30',p2.map((_,i)=>z*(1.89-1.54*i/p2.length)),.95);
 for(let i=0;i<2;i++){
  const landing=i?78.81:75.94,bound=i?79.99:79.42,launch=i?84.45:84.11;
  const f=S(landing-1.94,landing,t),b=S(bound,bound+.44,t),h=sin(pi*b),lift=S(launch,launch+2.54,t);
  if(f<=0||lift>=1)continue;
  const meet=i?.775:.267;
  let [x,y]=fork.pos(i?mix(1,meet,b):mix(.04,meet,b));
  const turn=i?S(82.65,83.34,t):0;
  x+=i?17-7*b+50*turn:0;
  y-=i?3-3*b+7*turn+22*sin(pi*turn):0;
  x+=(i?1:-1)*(1-f)*775+lift*(i?903:964);
  y+=-399*(1-f)-31*sin(3*pi*f)-h*54-198*lift-134*sin(1.69*pi*lift);
  let air=1-S(landing-.15,landing+.18,t)+S(launch-.11,launch+.12,t);
  let wing=sin(34.6*t+i*2),tilt=.041*sin(t*5.9+i)+.19*sin(t*10)*air;
  let face=i&&turn<.51?-1:1;
  const scale=z*(i?.955:1)*(.81+.19*f-.40*lift);
  alp(S(0,.17,f)*(1-S(.81,1,lift)),()=>{
   let [X,Y]=P(x,y);
   c.translate(X,Y);c.scale(scale*face*(1-.67*sin(pi*turn)**6),scale);
   const look=gauss(t-81.27,.346)+.54*gauss(t-77.55,.25)+.64*gauss(t-82.42,.26);
   const shade=i?'#465751':'#4d5436';
   const olive=i?'#889153':'#a49838';
   // Segmented toes on the same twig.
   for(let j=0;j<2;j++){
     let a=-4+j*8;
     alp(1-air,()=>{
       line([[a-3,-12],[a+1,-5],[a,-.64]],'#574938',1.33);
       line([[a-3,1],[a,-.64],[a+4,1]],'#574938',1.15)
     })
   }
   c.translate(1,-21.6+tilt*5+2*look-3*air);
   c.rotate(-.08+tilt+.23*look+.18*air);
   if(air>0){
    c.save();c.translate(4,-4);c.rotate(wing*1.24*air-.72);c.scale(air,air);
     path(shade,[[0,4],[-2,-23,-28,-44,-42,-43],[-35,-31,-25,6,-2,5]]);
     c.restore()
   }
   c.save();c.translate(-14,4);c.rotate(-.16+.1*sin(t*4+i)+.27*air);
   path('#354246',[[0,-5],[-33,4],[-45,7],[-44,10],[-23,8],[-39,12],[-34,14],[2,4]]);
   line([[-41,8],[-6,0]],'#82896c',1.56,.78);
   c.restore();
   let body=c.createLinearGradient(0,-14,6,16);
   for(let [v,k] of [[0,shade],[.29,olive],[.45,'#ad9f5f'],[.74,'#e9d5a8'],[.9,'#fff5d8'],[1,'#c6b594']])body.addColorStop(v,k);
   path(body,[[-31,9],[-25,0,-19,-19,6,-16],[26,-16,23,10,11,13],[-1,20,-14,10,-21,9]]);
   for(let j=0;j<24;j++){
     let u=j/24,X=-18+u*27,Y=6+6*sin(pi*u)+2*sin(45*u);
     line([[X,Y],[X-2.75,Y-2.17]],j%2?'#806749':'#fffbe5',.63,.63)
   }
   c.save();c.translate(9,-10);c.rotate(.12*sin(5*t+i)+.39*look-.11*air);
   let g=c.createLinearGradient(-6,-9,5,10);
   g.addColorStop(0,olive);g.addColorStop(.4,i?'#748447':'#979633');g.addColorStop(.61,'#a39d3f');g.addColorStop(1,'#f0cb6b');
   path(g,[[-12,-4],[-6,-20,14,-14,14,-4],[15,7,7,13,1,13],[-7,11,-10,8,-12,-4]]);
   for(let j=0;j<27;j++){
     const a=-2.25+1.92*(j/27),r=10.72+.98*sin(j*14);
     const x=1+r*cos(a),y=-.25+r*sin(a);
     line([[x,y],[x-3.7,y-1.25*cos(a)]],j%2?'#e5cd70':'#434b35',.47,.56)
   }
   path('#353826',[[3,1],[9,-3,10,-3,16,-2],[8,4,7,4,4,3]]);
   path('#423b30',[[12,-2],[23,.5],[12,2]]);
   line([[13,0],[21,.47]],'#d5b476',.65);
   c.save();c.translate(6,-1.74);
   c.scale(1,1-.91*gauss(sin(t*1.54+i),.064));
   dot(0,0,3.92,'#fcf9e8');dot(.23,0,2.84,'#221e19');dot(.95,-.92,.79,'#fffffb');
   c.restore();c.restore();
   // Separate shoulder, coverts and primary feathers follow the downstroke.
   c.save();c.translate(-1,-4);c.rotate(.08+air*(.47-1.39*wing));
   let len=29+13*air;
   for(let j=0;j<6;j++){
     let f=(j-2.5)*(1.71+air*2),X=-len-4*sin(j*.56),Y=9+f;
     path(j%2?shade:'#515b49',[[0,-3],[X*.56,Y-7,X,Y],[X-1,Y+2,X+7,Y+1],[X*.47,Y+3,4,1,0,-3]]);
     line([[X+2,Y],[X*.41,Y*.61]],'#c8bc82',.71,.76)
   }
   let wash=c.createLinearGradient(0,-8,0,8);
   wash.addColorStop(0,olive);wash.addColorStop(.68,shade);wash.addColorStop(1,'#596648');
   path(wash,[[3,1],[1,-13,-17,-5,-24,4],[-16,3,-16,9,-8,7],[1,7,4,2,3,1]]);
   for(let k=0;k<5;k++)line([[-17+k*3,3-k*.72],[-9+k*2.8,-.41-k*.63]],'#cfbd76',.79,.63);
   c.restore();
  })
 }
}

/* The hand in hand passage, winter plum and the mountain mark occupy one
   continuous sheet. All positions and pressures are baked in world space. */
const wayCamera=[
 [61.55,0,0,1,705,425,0,0],[62.34,314,0,1.055,708,415,.014,0],
 [63.42,744,0,1.116,649,389,-.028,0],[64.30,1094,0,1.142,623,383,.024,0],

 [64.78,1217,0,1.198,521,419,-.225,.38],[65.29,1410,0,1.287,397,452,-.478,.775],
 [65.98,1584,0,1.296,398,452,-.475,.775],[66.74,1788,0,1.296,398,452,-.475,.775],
 [67.12,1917,0,1.264,407,451,-.468,.751],[67.61,2227,0,1.189,527,438,-.193,.278],
 [68.10,2370,-4,1.165,595,465,-.02,0],
 [68.66,2428,-57,1.234,615,469,-.041,0],[69.63,2430,-180,1.308,624,446,-.06,0],
 [70.86,2430,-366,1.238,639,394,-.025,0],[72.13,2437,-465,1.094,638,393,0,0],
 [73.73,2455,-565,.973,636,364,0,0],[75.41,2510,-506,1.15,633,369,.01,0],
 [77.82,2591,-503,1.43,624,375,0,0],[79.75,2696,-559,1.69,626,388,-.018,0],
 [82.45,2866,-658,1.858,630,393,.012,0],[84.04,2966,-699,1.61,640,377,.02,0],
 [85.31,2661,-540,.95,636,349,.017,0],[86.15,2547,-463,.838,635,349,0,0],
 [86.98,2711,-326,.934,621,356,-.035,0],[87.94,3049,-118,1.094,609,364,-.08,0],
 [88.83,3177,68,1.16,586,386,-.083,0],[89.72,3318,156,1.109,587,411,-.045,0],
 [90.54,3549,153,1.089,608,424,-.016,0],[91.49,3853,32,1.033,627,446,-.045,0],
 [92.17,4059,-112,.991,626,437,-.045,0],[92.91,4311,42,1.046,618,418,-.035,0],
 [93.65,4567,17,1.106,607,432,-.01,0],[94.19,4730,-63,1.22,600,418,0,0],
 [94.72,4770,-105,1.32,586,392,0,0],[95.04,4810,-83,1.20,597,395,0,0],
 [95.55,5000,0,1,641,420,0,0]
];
const wayArt=(()=>{
 const A=[],B=[],limbs=[],flowers=[],snow=[],ridges=[],bridges=[];
 let seed=804248;
 function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function stroke(p,b,e,n,fn){for(let i=0;i<=n;i++){if(p.length&&i===0)continue;p.push([...fn(i/n),mix(b,e,i/n)])}}
 function to(p,x,y,e){let [a,b,s]=p.at(-1);stroke(p,s,e,Math.ceil(Math.hypot(x-a,y-b)/3),u=>[mix(a,x,u),mix(b,y,u)])}
 function bez(p,e,x1,y1,x2,y2,x,y){
  let [a,b,s]=p.at(-1),n=Math.ceil((Math.hypot(x1-a,y1-b)+Math.hypot(x2-x1,y2-y1)+Math.hypot(x2-x,y2-y))/2);
  stroke(p,s,e,n,u=>{let v=1-u;return [v*v*v*a+3*u*v*(v*x1+u*x2)+u*u*u*x,v*v*v*b+3*u*v*(v*y1+u*y2)+u*u*u*y]})
 }
 // New alternating waves begin only after the straight has been written.
 const trunk=(u,side)=>{
   const trunkX=2430+8.91*sin(2.51*pi*u)*sin(pi*u),f=S(0,.17,u);
   const offset=side>0?(9+4.7*sin(pi*u))*cos(9*pi*u+.27*sin(21*u)):-9*mix(1,.178*cos(9*pi*u+.27*sin(21*u)),f);
   return [trunkX+offset*(1-S(.91,1,u)),-64-300*u]
 };
 for(let color=0;color<2;color++){
  const p=color?B:A,side=color?-1:1;
  stroke(p,61.55,64.61,610,u=>{
   const x=1220*u, wave=S(56,277,x)*(1-S(1010,1220,x));
   const axis=wave*(12.8*sin((x-29)*.0082)+6.6*sin(x*.0124));
   let y=mix(9,(21.6+5.4*cos(.011*x))*cos((x-40)*TAU/308),wave);
   return [x,axis+side*y]
  });
  to(p,2370,side*9,68.04);
  stroke(p,68.04,68.53,80,u=>[2370+(60+side*9)*sin(u*pi/2),-64+(64+side*9)*cos(u*pi/2)]);
  stroke(p,68.53,70.97,340,u=>trunk(u,side));
 }
 for(let i=1;i<B.length;i++){
  let y=B[i][1]-A[i][1],dy=B[i-1][1]-A[i-1][1];
  if(y>=0&&dy<0&&B[i][2]<70.9)bridges.push([i,B[i][2],B[i][2]<65?13:5])
 }
 const root=[2430,-364];
 const rail=[root,[2486,-428],[2549,-458],[2624,-480],[2705,-551],[2789,-582],[2846,-635],[2912,-659],[2980,-678],[3030,-703]];
 const left=[root,[2376,-421],[2313,-470],[2231,-528],[2160,-585],[2069,-610],[1998,-655],[1931,-711]];
 const top=[root,[2421,-474],[2436,-587],[2416,-675],[2422,-769],[2458,-826],[2453,-895]];
 // Cubic Hermite through hand-placed junctions, with a slight irregular brush bend.
 function bough(points,start,end,w=1.65,rank=1){
  let ds=[0],p=[],n=points.length;
  for(let i=1;i<n;i++)ds.push(ds.at(-1)+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
  const tl=ds.at(-1);
  for(let i=1;i<n;i++){
   let a=points[i-1],b=points[i],prev=points[Math.max(0,i-2)],next=points[Math.min(n-1,i+1)],d=ds[i]-ds[i-1];
   let bow=(rng()-.5)*d*.113;
   let M=(x,k,u)=>mix(x,b[k],smooth(u))+u*(1-u)*((1-u)*(b[k]-prev[k])*(i===1?.87:.48)-u*(next[k]-x)*(i===n-1?.91:.48));
   let nseg=Math.max(15,Math.ceil(d/1.44));
   for(let j=i===1?0:1;j<=nseg;j++){
    let u=j/nseg,q=(ds[i-1]+u*d)/tl,f=bow*sin(pi*u)**2;
    let x=M(a[0],0,u)-f*(b[1]-a[1])/d,y=M(a[1],1,u)+f*(b[0]-a[0])/d;
    let width=w*(.095+.905*(1-q)**.67)*(.956+.067*sin(35*q)+.041*cos(69*q));
    p.push([x,y,mix(start,end,q),width,q]);
   }
  }
  limbs.push(p);
  // Uneven clusters of mineral red and dilute rose, right across the canopy.
  const count=Math.max(1,Math.round(tl/(rank===2?60:49)));
  for(let j=0;j<count;j++){
    let u=j===count-1?.995:(j+.51+rng()*.43)/count;
    if(u<.137)continue;
    let [x,y]=p[Math.floor(u*(p.length-1))],a=rng();
    let r=3.32+rng()**1.13*4.75,rot=rng()*TAU,m=rng();
    flowers.push([x,y,a,r,rot,m,rng()<.155?84.13+rng()*2.65:Infinity,rng()]);
    if(r>4.8&&rng()<.66)flowers.push([x+r*1.29*cos(rot),y+r*1.29*sin(rot),a+.23,r*.556,rot+.94,rng(),Infinity,rng()]);
  }
  return p
 }
 const railPath=bough(rail,70.97,74.18,5.76);
 bough(left,70.97,73.31,5.69);bough(top,70.97,73.68,5.13);
 const lists=[
 [left[1],[2302,-436],[2238,-439],[2182,-460]],
 [left[3],[2183,-515],[2104,-536],[2047,-533]],
 [left[4],[2129,-650],[2128,-709],[2096,-773],[2099,-819]],
 [left[5],[2009,-607],[1939,-632],[1909,-667]],
 [left[6],[1972,-712],[1984,-760]],
 [left[3],[2207,-600],[2215,-652]],
 [top[2],[2378,-643],[2347,-712],[2348,-787]],
 [top[2],[2492,-662],[2548,-711],[2564,-766],[2554,-831]],
 [top[4],[2378,-819],[2358,-881]],
 [rail[2],[2595,-522],[2601,-579],[2580,-631]],
 [rail[3],[2653,-530],[2656,-595],[2692,-652]],
 [rail[4],[2734,-614],[2726,-667],[2747,-729]],
 [rail[5],[2824,-648],[2835,-702],[2827,-761]],
 [rail[6],[2878,-715],[2920,-779],[2925,-831]],
 [rail[8],[2992,-744],[2976,-787],[2988,-840]],
 [trunk(181/300,-1),[2505,-294],[2572,-335],[2633,-345],[2690,-376]],
 [trunk(.5,-1),[2378,-280],[2309,-322],[2281,-391]]
 ];

 for(let group of lists){
   let first=71.08+Math.hypot(group[0][0]-2430,group[0][1]+364)*.00496,last=first+1.26;
   bough(group,first,last,2.39);
   let j=2,x=group[j][0],y=group[j][1],s=rng()<.47?-1:1;
   bough([group[j],[x+29*s,y-28],[x+(32+rng()*20)*s,y-55-rng()*28]],last-.14,last+.56,1.16,2);
 }
 // The travelling nib threads through and behind the longest dark bough.
 // Small alternating raised arcs follow the branch tangent and normal.
 let turns=11;
 for(let i=1;i<=1500;i++){
  let u=i/1500,v=u*(railPath.length-1),k=Math.floor(v);
  let [x,y]=railPath[k],[X,Y]=railPath[Math.min(k+1,railPath.length-1)];
  let [a,b]=railPath[Math.max(0,k-9)],[d,e]=railPath[Math.min(k+5,railPath.length-1)];
  let theta=Math.atan2(e-b,d-a),ph=TAU*(turns*u+.40*sin(TAU*u*1.59)+.101*sin(TAU*u*3.13));
  let fac=S(0,.06,u)*(1-S(.97,1,u)),r=fac*(5.76+.94*cos(27*u)+.91*sin(14*u));
   let h=r*.028*sin(ph),l=r*cos(ph);
  A.push([mix(x,X,v-k)+h*cos(theta)-l*sin(theta),mix(y,Y,v-k)+h*sin(theta)+l*cos(theta),70.97+13.35*(1.23*u-.23*u*u)])
 }
 bez(A,84.99,3065,-723,3086,-697,3091,-647);
 bez(A,89.26,3119,-501,3167,173,3257,201);
 bez(A,89.90,3280,208,3368,207,3417,207);
 // The contour gathers height in successively larger folds, then finds the mark.
 stroke(A,89.90,90.81,238,u=>[3417+264*u,207-8.9*sin(u*pi)*S(0,.19,u)-10*u]);
 for(let pt of [[3726,72,90.98],[3779,125,91.13],[3854,-40,91.35],[3915,43,91.56],[3971,-101,91.77],[4013,-28,91.88],[4092,-236,92.20],[4321,123,92.89]])to(A,...pt);
 stroke(A,92.89,93.86,235,u=>[4321+344*u,123-160*smooth(u)-28*sin(u*TAU*2.6)*S(1,.81,u)]);
 to(A,4770,-37,93.94);
 const knot=u=>[4770+28*(-sin(TAU*u)+2*sin(2*TAU*u)),-37+27*(cos(TAU*u)+2*cos(2*TAU*u)-3)];
 stroke(A,93.94,94.88,470,knot);
 bez(A,95.55,4874,-37,4881,0,5000,0);
 for(let p of [A,B])for(let i=0;i<p.length;i++){
   let [x,y,t]=p[i],s=(x-.3*y)*.018;
   let w=(p===A?3.10:2.10)*(1+(.048*sin(s)+.019*sin(s*3.5))*S(0,39,x)*(1-S(4880,5000,x)));
   if(p===B)w+=(6.23+.50*cos(17*t)-3.27*S(68.46,71.18,t))*S(68.12,68.65,t);
   if(t>70.8&&p===A)w*=1-.244*S(70.8,72,t)*(1-S(84.32,86,t));
   p[i][3]=w;
 }
 for(let i=0;i<474;i++)snow.push([rng()*1670,rng()*961,rng()*TAU,16+32*rng(),.6+rng()**2*1.72]);
 // Individual silhouettes fade into the paper as ink diffuses, never with time.
 let palette=['#558b95','#46737d','#58896e','#286b65'];
 for(let j=0;j<4;j++){
  let p=[],z=[-1160,-747,-385,-124][j];
  for(let i=0;i<=672;i++){
   let x=2870+i*3.04,k=i*.0193+j*21.65;
   let env=S(2870,3168,x)*(1-S(4518,4912,x));
   let base=42+j*48-(159+38*j)*S(3350,4089,x)*(1-S(4127,4750,x));
   let y=base+48*cos(k*1.31)+22*sin(k*2.75)+12*cos(k*5.77)+5.7*cos(k*12.97)+2.55*sin(k*22.31)+1.17*(rng()-.5);
   p.push([x,y+(1-env)**2*246,env]);
  }
  ridges.push([p,z,palette[j]]);
 }
 // Second flush. Use the same seed after the original geometry is baked.
 const added=Math.round(flowers.length*.80);
 let sites=limbs.flatMap(p=>p.filter((q,i)=>q[4]>.22 && i%7===0));
 for(let i=0;i<added;i++){
   let x,y;
   for(let attempt=0;attempt<7;attempt++){
    [x,y]=sites[Math.floor(rng()*sites.length)];
    if(!flowers.some(([a,b])=>(x-a)**2+(y-b)**2<9**2))break;
   }
   let a=rng();
   flowers.push([x,y,a,3.38+rng()*3.54,rng()*TAU,rng(),rng()<.098?84.29+2.41*rng():Infinity,rng()])
 }

 // Each branch inherits its junction on the red rail and the ink distance
 // to that junction. Use the same clock as the nib, including its slowdown.
 const pass=u=>70.97+13.35*(1.23*u-.23*u*u);
 const distance=(q,p)=>Math.hypot(q[0]-p[0],q[1]-p[1]);
 const network=[];
 for(const limb of limbs){
   let best=Infinity,rootTime=pass(0),rootDist=0,len=0;
   for(const site of network){
     const d=distance(limb[0],site[0]);
     if(d<best){best=d;rootTime=site[1];rootDist=site[2]+d}
   }
   for(let i=0;i<limb.length;i++){
     if(i)len+=distance(limb[i],limb[i-1]);
     network.push(limb===railPath?[limb[i],pass(i/(limb.length-1)),0]:[limb[i],rootTime,rootDist+len]);
   }
 }
 for(let flower of flowers){
   const [x,y,jitter,r,rot,m]=flower;
   let best=Infinity,branch;
   for(let site of network){
     const d=distance(flower,site[0]);
     if(d<best){best=d;branch=site}
   }
   let at=railPath.find(p=>p[1]<=y)||railPath.at(-1);
   const [p,time,dist]=branch;
   let trigger=Math.max(p[2]+.09,Math.max(72.42,time)+.18+.0028*(dist+best))+.103*jitter;
   const crown=82.4+1.04*clamp((x-2790)/258)+.27*clamp((-y-638)/228)+.21*m;
   flower[2]=(x<=at[0]+5.4||dist<2)?Math.min(trigger,crown):crown;
   if(flower[6]!==Infinity)flower[6]=Math.max(flower[2]+.52,83.54+1.84*flower[7])
 }
 const shadow=V.curve([3726,252],[3916,231,4014,7,4109,2],[4173,6,4253,187,4336,181],
   [4426,175,4513,82,4585,114],[4655,140,4740,2,4809,25],[4863,45,4928,103,5020,66]);
 return {A,B,limbs,flowers,bridges,snow,ridges,knot,shadow}
})();
function wayNow(path,t){
 let i=0,j=path.length-1;if(t<=path[0][2])return [0,path[0]];if(t>=path[j][2])return [j,path[j]];
 while(i+1<j){let k=i+j>>1;if(t<path[k][2])j=k;else i=k}
 let a=path[i],b=path[j],w=clamp((t-a[2])/(b[2]-a[2]));
 return [i,[mix(a[0],b[0],w),mix(a[1],b[1],w),t,mix(a[3],b[3],w)]]
}
function wayTip(t){return wayNow(wayArt.A,t)[1].slice(0,2)}
// A thin rolling bank obscures the lower sail before the mountains
// acquire snow. The near edge rises first and travels faster.
const snowFront=(()=>{
 let sheet,ctx,img;
 return function(t){
  if(t<=66.48||t>=68.66)return;
  const a=t-66.48;
  if(!sheet){
   sheet=createCanvas(480,172);
   ctx=sheet.getContext('2d');img=ctx.createImageData(480,172)
  }
  const field=daySheet.pigment(),d=img.data;
  function fog(x,y){
   let X=Math.floor(x),Y=Math.floor(y);
   let i=1023&X,j=1023&(X+1),l=(1023&Y)<<10,m=(1023&(Y+1))<<10;
   return mix(mix(field[l+i],field[l+j],x-X),mix(field[m+i],field[m+j],x-X),y-Y)
  }
  const entry=S(0,.87,a),out=1-S(1.07,2.18,a);
  for(let i=0;i<480;i++){
   const x=i*2.667,q=x-175*a,u=x-308*a;
   const dy=19*sin(.0127*q)+11*cos(.019*u);
   const ridge=284-54*entry+dy;
   const flood=S(-690,29,967*a-x-13),top=6+46*entry+50*flood;
   const tone=entry*out*flood;
   for(let j=0;j<172;j++){
     const z=(j*480+i)*4;
     if(tone<=.001){d[z+3]=0;continue}
     const y=j*2.84,n=fog(q*.42,y*.91+25*a),v=fog(u*.93+n,y*1.73+n*.56);
     let height=(y-ridge+.53*n+.48*v+9*cos(.028*q+.026*y))/top;
     let pigment=clamp(.62+.014*n+.009*v+.21*entry);
     let alpha=tone*pigment*(1-S(.09,1.51,Math.abs(height)));
     const flare=clamp(.36+.006*v+.17*height+.21*n/34);
     d[z]=219+37*flare;d[z+1]=231+19*flare;d[z+2]=227+6*flare;d[z+3]=255*alpha
   }
  }
  ctx.putImageData(img,0,0);
  c.drawImage(sheet,0,0,1280,488)
 }
})();
// Stable fragments of light, measured in positions on the paper. Under the
// low camera they spread apart and pass under the lower edge of the frame.
const crossingWater=(()=>{
 let state=63422;
 const R=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const water=Array.from({length:1170},()=>[965+4500*R(),(R()-.5)*1550,7+R()**3*58,R(),R()*TAU]);
 return function(t,P,L){
   const y=L.horizon,deep=L.deep;
   const sky=c.createLinearGradient(0,0,0,720);
   for(let [u,a] of [[0,'#83aeb5d7'],[.17,'#d6e2d79b'],[(y-16)/720,'#ffeacaee'],[y/720,'#fff1d9d3'],[(y+8)/720,'#97b6b7be'],[.476,'#bad3d3b7'],[.68,'#c2d8d5a0'],[1,'#e0e0d35e']])sky.addColorStop(u,a);
   c.fillStyle=sky;c.fillRect(0,0,1280,720);
   const shift=104*sin((L.theta-4)*pi/180)+27*(66-t);
   glow(611+shift,y-17,671,'#fff9e5',.85,.212);
   glow(523+shift,y-26,179,'#ffc16e',.41,.59);
   glow(607+shift,127,441,'#fffff4',.33,.12,-.053);
   line([[0,y],[1280,y]],'#889d9c',.84,.46);
   // Far ridges and a nearer sail move by different amounts as we turn.
   c.save();c.translate(shift*.52,y-238);
   riverScroll.sea(t,shift);
   c.restore();
   glow(577+shift,y,383,'#fff1cc',.73,.075);
   // As the viewpoint lowers, the reflected brush marks become longer.
   if(deep>.001)for(let [u,v,len,b,ph] of water){
     let [x,H]=P(u,v);
     if(x< -150||x>1430||H<=y+3||H>733)continue;
     let q=(H-y)/Math.max(152,L.y-y);
     let f=deep*S(.014,.32,q)*(1-S(2.2,3.65,q));
     if(f<=.002)continue;
     let gold=Math.abs(x-536-shift)<32+40*q;
     let l=Math.min(126,len*q*(.67+.2*cos(2.8*t+ph))+.4);
     let opacity=(.53+.47*sin(3.9*t+ph))*(gold?.91:b>.63?.67:.34)*f;
     let p=[[x-l,H+.39*q],[x-.4*l,H-.28*q],[x+.56*l,H],[x+l,H-q*.54]];
     sizePath(p,gold?'#fff0b4':b>.63?'#fffef3':'#549399',[.1,.69+q*.94,.31+q*.72,.08],opacity);
   }
   // Patches of reflected sky pass on both sides of the pen. They live
   // at fixed distances down the river, like the fibres on the paper.
   if(deep>.001){
     for(let j=0;j<270;j++){
       let X=1210+((99.394*j+147*sin(42*j)+5000)%1150);
       let Y=(j%2?1:-1)*(24+241*(.5+.5*cos(j*15.856)));
       let [a,b]=P(X,Y);
       if(b<y+15||b>751||a< -140||a>1420)continue;
       let q=(b-y)/(L.y-y),tone=sin(j*445.5);
       let opacity=deep*S(.28,.81,q)*(1-S(2.6,3.4,q))*(.7+.30*sin(1.56*t+j*3.77));
       if(!opacity)continue;
       const l=(11+8*tone)*q*(1+.21*sin(2*j+2.84*t));
       let edge=samples(10,f=>[a+(2*f-1)*l,b+(.4+.43*q)*sin(f*5+1.71*t+j)]);
       sizePath(edge,j%4?'#fffef1':'#65948e',edge.map((p,k)=>.07+(1.28*q+.32)*sin(k*pi/10)),opacity*(j%4?.76:.3))
     }
     const pools=[[1440,146,14],[1558,-128,19],[1657,119,22],[1769,-189,22],[1920,109,17],[2127,-95,9]];
     for(let [i,[X,Y,size]] of pools.entries()){
       let [a,b]=P(X,Y);
       if(b<y+16||b>797||a< -219||a>1499)continue;
       let q=(b-y)/(L.y-y),amp=deep*S(.31,.8,q)*(1-S(2.6,3.65,q));
       if(amp<=.001)continue;
       for(let m=0;m<3;m++){
         let k=size*(.62+.39*m+.1*sin(1.7*t+i));
         let stroke=samples(42,v=>{
           let r=.35+.38*m+v*4.37;
           return P(X+.76*k*sin(r),Y+k*cos(r))
         });
         sizePath(stroke,m===1?'#658e8c':'#fff9e8',stroke.map((p,k)=>.09+(m===1?.96:1.48)*q*sin(pi*k/42)),amp*(m===1?.31:.78))
       }
     }
   }

   // Two pale sightlines meet on the horizon, exactly tangent to the ink.
   if(deep>.001)for(let side of [1,-1]){
      let rail=samples(82,j=>{
       let h=450*j/Math.max(.001,1-j);
       return P(L.pen[0]+h,side*9)
      });
      let w=rail.map((_,i)=>mix(side>0?1.74:1.26,.12,i/82));
      sizePath(rail,side>0?'#ad5441':'#364847',w,.44*deep)
   }
 }
})();
function wayPaint(t,P,map=false,lens=null){
 if(map)t=100;
 let tip=wayTip(t); if(t<=61.55)return tip;
 const {A,B,limbs,flowers,bridges,snow,ridges,knot}=wayArt;
 const scaleAt=(x,y)=>{let [a,b]=P(x,y),[d,e]=P(x,y+1);return Math.hypot(d-a,e-b)};
 const z=scaleAt(...tip),inkBlack='#2c2b29';
 c.save();
 c.lineCap=c.lineJoin='round';

 let fog=S(64.35,65.25,t)*(1-S(66.98,67.95,t));
 if(!map&&lens&&fog>0)alp(fog,()=>crossingWater(t,P,lens));
 if(!map&&t>66.48&&t<68.66)snowFront(t);
 if(!map){riverScroll.snowland(t,P);riverScroll.green(t,P)}
 let cool=S(67.71,69.79,t)*(1-S(82.36,86.56,t));
 if(!map&&cool>0){
   let [x,y]=P(2560,-527);
   glow(631+.15*(x-660),400,1088,'#698997',.182*cool,.612,-.23);
   glow(428+.23*(x-400),383,790,'#64828a',.115*cool,.704,.19);
   glow(895+.21*(x-670),445,654,'#758c91',.085*cool,.65,-.22);
   for(let [a,b,k,v,r] of snow){
    let xx=((a+1942+24*sin(t*1.13+k)+(x-650)*(.084+.067*r))%1670)-246;
    let yy=((b+961+v*(t-72)+(y-350)*.133)%961)-120;
    if(xx<-4||xx>1284||yy<-3||yy>723)continue;
    alp(cool*(.65+.28*cos(1.21*t+k)),()=>dot(xx,yy,r,'#fffef9'))
   }
 }

 if(t>88.21&&map){
  // All four mountain washes have permanent world boundaries and heights.
  // Project each (flat) wash on its own depth plane. The ring miniature is
  // sampled separately since the final ring projection is not affine.
  for(let j=0;j<ridges.length;j++){
   let [p,h,col]=ridges[j];
   if(map){
    let run=p.map(([x,y])=>P(x,y));
    let base=p.slice().reverse().map(([x,y,e])=>P(x,y+e*106));
    c.beginPath();for(let a of [...run,...base])c.lineTo(...a);
    c.fillStyle=col;alp(.21+j*.051,()=>c.fill());
   }
  }
 }
 // A single filled ribbon keeps a changing nib pressure smooth, including
 // in foreshortening. No frame can move points in the already drawn prefix.
 function trace(p,col,alpha=1,first=0,last=p.length-1,oversize=0){
  if(p[first][2]>t)return;
  let [cut,end]=wayNow(p,t),cap=Math.min(last,cut),ps=[],ws=[],prev=null;
  function finish(){
   if(ps.length>1)sizePath(ps,col,ws,alpha);
   ps=[];ws=[];
  }
  function show(a){
   let [x,y,w]=a;
   if(!map&&(x< -71||x>1351||y<-71||y>791)){
    if(ps.length){ps.push([x,y]);ws.push(w);finish()}
    prev=a;return
   }
   if(prev&&ps.length===0){ps.push(prev.slice(0,2));ws.push(prev[2])}
   ps.push([x,y]);ws.push(w);prev=a
  }
  let sample=q=>{
   let [x,y,,w]=q,[i,j]=P(x,y);
   let wide=map?(p===A||p===B?2.35:1.68):1;
   let scale=lens||map?scaleAt(x,y):z;
     if(lens)scale*=1-.384*lens.deep;
   show([i,j,Math.max(map?(p===A?1.18:p===B?.85:.57):.22,scale*(w*wide+oversize))])
  };
  for(let j=first;j<=cap;j++)sample(p[j]);
  if(cut<last&&end[2]>p[cut][2])sample(end);
  finish()
 }
 if(!map&&t>91.03){
  const ridge=wayArt.shadow,part=ridge.filter(([x])=>x<=V.key(t,[[91.03,3726],[92.34,4149],[93.52,4651],[94.86,4890],[95.52,5020]]));
  if(part.length>1){
   const run=mapped(P,part),l=part.map(([x])=>z*S(3726,3887,x)*(1-S(4832,5020,x))*(1.58+.28*sin(.039*x)));
   sizePath(run,inkBlack,l.map(k=>k*2.6),.049);sizePath(run,inkBlack,l,.48)
  }
 }
 for(let p of limbs)trace(p,inkBlack,.933);
 trace(B,inkBlack);if(!map&&t>=87.41)trace(A,papercol,.74*S(87.41,88.58,t),0,A.length-1,3.2);trace(A,red);
 // Selectively overpaint only the strands that are above at a crossing.
 for(let [i,s,n] of bridges){
   if(t<=s-.05)continue;
   trace(B,inkBlack,1,i-n,i+n)
 }
 if(t>=93.94){
  let limit=clamp((t-93.94)/.94);
  for(let a of [.209785,.543119,.876452]){
   if(a-.014>=limit)continue;
   let arc=samples(18,u=>{let [x,y]=knot(mix(a-.014,Math.min(limit,a+.014),u));return P(x,y)});
   let r=scaleAt(...knot(a));
   c.save();c.lineCap="butt";line(arc,papercol,r*(map?13.6:8.15),.946);c.restore();
   line(arc,red,r*(map?6.48:3.13))
  }
 }
 if(t>72.57){
  for(let [x,y,start,r,rot,m,fall,g] of flowers){
   let bloom=map?1:1.12*S(start,start+.344,t)-.12*S(start+.344,start+.59,t);if(!bloom)continue;
   let [X,Y]=P(x,y);
   let rad=scaleAt(x,y)*r*bloom*(map?1.68:1.21),u=Math.max(0,t-fall);
   if(X>-17&&X<1297&&Y>-17&&Y<738||map){
    let ox=X+rad*.43*cos(rot),oy=Y+rad*.43*sin(rot);
    let col=m<.42?'#9a222c':m<.69?'#bd3d3e':'#d47756';
    if(map){dot(ox,oy,Math.max(.82,rad),col);continue}
    // The petals meet around a tiny buff centre. Brush angle, petal count
    // and the amount of pigment are independent for each cluster.
    let pet=g<.182?3:5;
    let old=c.globalAlpha;

    c.globalAlpha=old*.101;dot(ox,oy,rad*1.29,'#b43632');
    c.globalAlpha=old*.91;dot(ox,oy,rad*.41,col);
    for(let i=0;i<pet;i++){
      const a=rot+TAU*i/pet+.081*cos(3*i+m),dx=cos(a),dy=sin(a),R=rad*(.974+.099*sin(i+rot));
      const M=(x,y)=>[ox+R*(dx*x-dy*y),oy+R*(dy*x+dx*y)];
      c.globalAlpha=old*(.81+.168*sin(m*TAU+i*1.49));c.fillStyle=i%2?col:'#b03232';
      c.beginPath();c.moveTo(ox,oy);
      c.bezierCurveTo(...M(.23,-.52),...M(.95,-.81),...M(1.09,-.14));
      c.bezierCurveTo(...M(1.34,.38),...M(.60,.81),ox,oy);c.fill();
      c.globalAlpha=old*.52;dot(...M(.32,0),R*.26,'#841728');
      if(rad>6.2)line([M(.73,-.428),M(.92,-.327)],'#ffeac8',.73,.83);
    }
    c.globalAlpha=old;

    let flash=S(start+.09,start+.28,t)*(1-S(start+.29,start+.71,t));
    if(flash>0)glow(ox,oy,rad*1.54,'#ffde9b',flash*.65);
    dot(ox,oy,rad*(.136+.10*flash),'#eab368');

    if(rad>3.6)for(let i=0;i<5;i++){
      let a=rot+i*TAU/5+.11*cos(i*8),k=.37+.12*cos(i*3);
      let x=ox+rad*k*cos(a),y=oy+rad*k*sin(a);
      if(rad>5.8)line([[ox,oy],[x,y]],'#facb77',.56,.92);
      dot(x,y,rad*.074,'#ffdd89')
    }

   }
   if(u>0&&u<4.8&&!map){
    let a=rot+2.41*u;
    let [sx,sy]=P(x+(36+45*g)*u+31*(sin(a)-sin(rot)),y+(36+18*m)*u+21*u*u);
    alp(.89*(1-S(3.61,4.8,u)),()=>{
     c.translate(sx,sy);c.rotate(a);c.scale(rad*.91,rad*(.49+.14*sin(a*1.6)));
     c.beginPath();c.moveTo(-1,0);c.bezierCurveTo(-.05,-1.6,1.2,-1.28,1,.09);c.bezierCurveTo(.9,1.26,.19,.79,-1,0);c.fillStyle='#b8312a';c.fill()
    })
   }
  }
 }
 if(!map&&t>=73&&t<=88)plumPair(t,P,z);
 c.restore();
 return tip
}

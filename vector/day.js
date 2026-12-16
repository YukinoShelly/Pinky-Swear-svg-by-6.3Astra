// Parallel pigment contours share the same shoreline as the snow particles.
// Cache their world-space coordinates, including the ragged edge of the wash.
let svgShorelines;
function svgDayWash(t,P){
  if(t<=26.8||t>=45.12)return;
  const sun=S(26.8,28.36,t)*(1-S(30.43,31.1,t));
  const lake=S(38.06,39.54,t)*(1-S(44.06,45.12,t));
  const dusk=S(29.76,31,t)*(1-S(38.63,39.52,t));
  if(sun>.001){
    const width=mix(142,1160,S(26.79,29.85,t)),k=pScale(P,485,-162);
    const [x,y]=P(485,-162),[u,v]=P(585,-162);
    const tilt=Math.atan2(v-y,u-x)-.036;
    glow(x,y,490*k,'#f3b259',.26*sun,.72,tilt);
    for(let i=0;i<10;i++){
      const a=i*.69,b=width*.84*cos(a),[X,Y]=P(485+b,-175-.036*b+58*sin(2.22*i));
      glow(X,Y,k*(.42+.15*sin(a))*width,i%2?'#ee8850':'#f6b066',sun*(.18+.064*sin(i*4)),(82+33*sin(a+.7))/width,tilt+.014*cos(i))
    }
  }
  if(lake>.001){
    // The two farther shoals turn with the camera, on the same plane as the
    // lotus leaves. Use projected positions, not a screen-space rotation.
    alp(.127*lake,()=>{c.fillStyle='#589e9d';c.fillRect(0,0,1280,720)});
    for(let i=0;i<17;i++){
      const x=1860+164*i,y=-334-49*sin(.0051*x)-21*cos(.0091*x)+38*cos(i*2.7);
      const [X,Y]=P(x,y),[u,v]=P(x+80,y),angle=Math.atan2(v-Y,u-X);
      const k=pScale(P,x,y),w=(372+93*sin(.91*i))*k;
      if(X < -w||X>1280+w||Y < -w||Y>720+w)continue;
      glow(X,Y,w,'#43898b',lake*.15,.49,angle);
      glow(X,Y,w*.82,'#568f88',lake*.11,.156,angle-.11*cos(i*1.7));
      glow(X,Y+44*k,w*.88,'#eff3e2',lake*.16,.117,angle)
    }
  }
  if(dusk<.001)return;
  if(!svgShorelines){
    function edge(depth){
      const path=[];
      function ray(x,y,u,v){
        let lo=0,hi=1640;
        for(let k=0;k<13;k++){
          const m=(lo+hi)/2;
          if(dayBand(x+m*u,y+m*v)>depth)lo=m;else hi=m
        }
        const xx=x+u*lo,yy=y+v*lo;
        const d=1.92*sin(.031*xx+.018*yy)+1.46*cos(.119*xx-.054*yy)+2.84*sin(.023*yy-.045*xx+sin(.022*xx)*4.1+depth*depth*.016);
        path.push([xx+u*d,yy+v*d])
      }
      for(let i=0;i<50;i++)ray(485,-162,cos(pi*(.5+i/50)),sin(pi*(.5+i/50)));
      for(let i=0;i<106;i++)ray(mix(485,2190,i/106),-162,0,-1);
      for(let i=0;i<74;i++)ray(2190,-162,cos(pi*(i/74-.5)),sin(pi*(i/74-.5)));
      for(let i=0;i<106;i++)ray(mix(2190,485,i/106),-162,0,1);
      return path
    }
    svgShorelines=[-47,-32,-26,-21,-16,-12,-8,-4,0,4,8,12,16,21,27,39].map(edge)
  }
  const flood=2700-2990*S(30.19,31.56,t),gate=3550-2050*S(38.37,39.21,t);
  const x=t<34?flood:gate,sign=t<34?1:-1;
  const wash=[.016,.023,.033,.044,.065,.086,.110,.133,.163,.182,.21,.238,.285,.331,.398,.48];
  const pens=[];
  for(let i=0;i<5;i++){
    const h=64*sin(i*2.26);
    const g=c.createLinearGradient(...P(x-sign*132,-106-h),...P(x+sign*256,-124+h));
    g.addColorStop(0,'#10274700');g.addColorStop(.27,'#1027470b');
    g.addColorStop(.51,'#1027474d');g.addColorStop(.75,'#102747c0');g.addColorStop(1,'#102747ff');
    pens.push(g)
  }
  for(let j=0;j<svgShorelines.length;j++){
    const pts=svgShorelines[j].map(([a,b])=>P(a,b));
    if(!j){
      for(let [w,a] of [[334,.064],[243,.068],[165,.084],[88,.092]])line(pts,'#ffad55',w,a*dusk)
    }
    alp(dusk*wash[j],()=>{
      c.beginPath();c.moveTo(...pts[0]);for(let k=1;k<pts.length;k++)c.lineTo(...pts[k]);
      c.closePath();c.fillStyle=pens[j%5];c.fill()
    })
  }
  // Quiet transparent pigment settles in the middle of the painted band.
  for(let i=0;i<20;i++){
    const x=340+116*i,y=-133+124*cos(i*2.13)-118*gauss(x-1380,349);
    const a=S(-50,424,x-flood)*S(-50,424,gate-x)*dusk;
    if(a<.01)continue;
    const [u,v]=P(x,y),k=pScale(P,x,y),r=(229+61*sin(4*i))*k;
    if(u < -r||u>1280+r||v < -r||v>720+r)continue;
    glow(u,v,r,i%3?'#446890':'#091835',a*.19,.81+.17*sin(i*6.1),.2*cos(i))
  }
}

// First draw a bank of grey-green mist behind the hull, then veil it with
// successive folds of warm vapour. No opacity change is applied to the boat.
function svgSkiffMist(t,P){
  if(t<=27.5||t>=31.8)return;
  const age=t-27.5,height=S(27.5,29.65,t),drift=19*age+1.6*age*age+4*sin(1.7*age);
  const low=32*age-4.7*sin(age*1.25),front=1256-24*(t-29.18)-23*S(30.03,30.8,t);
  function onSheet(project,z,paint){
    const [x,y]=project(980,105,z),[a,b]=project(981,105,z),[u,v]=project(980,106,z);
    c.save();c.transform(a-x,b-y,u-x,v-y,x,y);c.translate(-980,-105);paint();c.restore()
  }
  onSheet(P,-104,()=>{
    const a=height*(1-S(30.68,31.73,t));
    for(let i=0;i<9;i++){
      const x=790+147*i-drift,y=82+13*sin(.014*x)+7*cos(.025*x+.51*age)+12*sin(.005*x);
      const f=S(530,942,x)*(1-S(1730,2160,x))*a;
      glow(x,y,259+47*sin(i*1.09),'#659b98',.26*f,.236,.047*cos(1.7*i+.21*age));
      glow(x,y+38,226,'#fff6db',.53*f,.106,.05*sin(2.7*i+.14*age));
      glow(x,y+108+27*sin(1.66*i),243,'#84b1a7',.166*f,.366,-.09)
    }
  });
  return {show(project,z){
    onSheet(project,z,()=>{
      const a=height*(1-S(31.07,31.8,t));
      const bank=a*S(27.8,30,t),crest=129+9*age;
      for(let j=0;j<5;j++){
        const x=front+347+163*j,y=crest+8*cos(1.76*j+age);
        const w=497-24*j;
        c.save();c.translate(x,y);c.rotate(-.061);c.scale(1,.316);
        const g=c.createRadialGradient(0,0,0,0,0,w);
        g.addColorStop(0,'#fff7e3');g.addColorStop(.62,'#fff7e3');g.addColorStop(.75,'#f8f4e1d9');
        g.addColorStop(.88,'#faf6e854');g.addColorStop(1,'#fff9eb00');
        alp(bank,()=>{c.fillStyle=g;c.fillRect(-w,-w,2*w,2*w)});c.restore()
      }
      for(let i=0;i<9;i++){
        const x=832+118*i+low,y=crest+21*sin(.012*(x-low))+12*cos(.027*x-.64*age);
        const f=S(860,1197,x)*(1-S(1690,2050,x))*a*(.24+.76*S(29.32,30.27,t));
        const theta=.082*sin(i*1.11+age*.56);
        glow(x,y+46,196,'#73a69c',.222*f,.408,theta-.029);
        glow(x,y-18,209,'#fff1c7',.37*f,.151,theta-.045);
        glow(x+18,y+9,172,'#fffbe9',.55*f,.101,theta-.02)
      }
      // The last oar stroke goes behind a dense, pale shelf.
      glow(front+215,170,382,'#fff9e8',a*S(30.31,30.91,t),.364,-.098)
    })
  }}
}

function svgSnowFront(t){
  if(t<=66.48||t>=68.66)return;
  const age=t-66.48,arrival=S(0,.87,age),a=arrival*(1-S(1.07,2.18,age));
  for(let j=0;j<20;j++){
    const x=-330+99*j+122*age,y=284-54*arrival+19*sin(.0127*(x-175*age))+11*cos(.019*(x-308*age));
    const reach=S(-690,29,967*age-x-13),h=11+46*arrival+51*reach,op=a*reach*(.62+.38*arrival);
    if(op<.002)continue;
    const theta=.127*cos(1.8*j);
    glow(x,y,297,'#e5efea',.397*op,h/198,theta);
    glow(x+29,y-8,214,'#fff9e9',.327*op,h/216,-theta);
    glow(x-36,y+21,174,'#fffcef',.204*op,h/267,theta*.39)
  }
}

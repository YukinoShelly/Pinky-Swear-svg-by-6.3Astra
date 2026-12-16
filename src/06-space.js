// 星汉为幕。A static mineral-pigment painting on xuan, seen through moving cutouts.
const celestial=(()=>{
 
 let slate,earth,moon,stars,earthShade,moonShade,rs=98701;
 const R=()=>((rs=Math.imul(rs,1664525)+1013904223>>>0)/4294967296);
 function ground(w,h,u){
    const img=createCanvas(w*u,h*u),g=img.getContext('2d');
    g.scale(u,u);g.lineCap=g.lineJoin='round';return [img,g]
 }
 function colour(g,x,y,X,Y,...cs){
    let a=g.createLinearGradient(x,y,X,Y);
    cs.forEach((s,i)=>a.addColorStop(i/(cs.length-1),s));return a
 }
 function contour(g,pts){
    g.beginPath();for(let p of pts)g.lineTo(...p);g.closePath()
 }
 function stain(g,x,y,w,h,shade,strength,theta=0,d=.24,outline=.5){
    const a=R()*6,b=R()*6,f=R()*6,co=cos(theta),si=sin(theta);
    let n=Math.min(123,Math.ceil(w*.34+17)),r=0;
    g.beginPath();
    for(let i=0;i<n;i++){
       let p=TAU*i/n;
       r=r*.66+.37*(R()-.5);
       let m=1+d*(.39*sin(a+3*p)+.24*sin(5*p+b)+.17*cos(8*p+f)+.12*cos(13*p+b)+.76*r);
       let u=cos(p)*w*m,v=sin(p)*h*m;
       g.lineTo(x+u*co-v*si,y+u*si+v*co)
    }
    g.closePath();g.fillStyle=shade;g.globalAlpha=strength;g.fill();
    if(outline>0){g.lineWidth=outline;g.globalAlpha=strength*.66;g.strokeStyle=shade;g.stroke()}
    g.globalAlpha=1
 }
 function grain(g){
    g.save();g.resetTransform();
    const {width:w,height:h}=g.canvas;
    g.globalCompositeOperation='multiply';g.globalAlpha=.18;g.fillStyle=g.createPattern(tilePaper,'repeat');
    g.fillRect(0,0,w,h);
    let img=g.getImageData(0,0,w,h),p=img.data;
    for(let i=0;i<p.length;i+=4){
       let q=11*(R()+R()-1);
       p[i]+=q;p[i+1]+=q;p[i+2]+=q*.88
    }
    g.putImageData(img,0,0);g.restore()
 }
 function scatter(g,x,y,r,n,colors,k,a){
    for(let i=0;i<n;i++){
       let u=R()*TAU,l=r*Math.sqrt(R()),w=.4+R()**2*k;
       stain(g,x+l*cos(u),y+l*sin(u),w,w*(.23+.78*R()),colors[i%colors.length],a*(.35+R()),R()*pi,.55,0)
    }
 }
// 星汉迢迢 — two layers of mineral pigment, optically lifted from a dark page.
// Warp the brush bed itself. All ripples and clusters remain locked to the sky.
let drifting,orbitalEarth;
function twilight(){
 const [img,g]=ground(1560,956,1.25),w=img.width,h=img.height;
 let pix=g.createImageData(w,h),p=pix.data;
 const lattice=Float32Array.from({length:65536},()=>R()-.5);
 function N(x,y){
   let i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);
   let a=(i+256*j)&65535;
   return mix(mix(lattice[a],lattice[(a+1)&65535],u),mix(lattice[(a+256)&65535],lattice[(a+257)&65535],u),v)
 }
 function river(x){return 579-.75*x+.000141*x*x+56*cos(x*.0069-.93)}
 const centers=new Float32Array(w);
 for(let i=0;i<w;i++)centers[i]=river(i*.8-125);
 for(let i=0;i<h;i++){
   const y=i*.8-135;
   for(let j=0;j<w;j++){
     const x=j*.8-125,k=(i*w+j)*4,dy=y-centers[j];
     const b=N(x*.005,y*.006),a=N(x*.0024,y*.0041);
     const X=x*.007+1.85*a+.5*b,U=dy*.012+2.2*b+1.1*a;
     const a1=N(X,U),a2=N(X*2.21,U*2.62+a1*1.25),a3=N(X*5.6,U*6+1.8*a2);
     const a4=N(X*12.2,U*14+2.1*a3),a5=N(X*27,U*31+a4),a6=N(X*57,U*68);
     let ink=.56*a1+.42*a2+.28*a3+.18*a4+.12*a5+.09*a6;
     let bank=dy+102*b+52*a2+24*a3,core=bank+21*cos(x*.012)+35*sin(y*.017);
     let fade=1-.72*S(804,1066,x),nebula=gauss(bank,149),milk=gauss(core+34,54);
     let cloud=fade*(.38+ink*1.15+.5*a)*nebula;
     let blue=fade*(.50+ink*.97+.6*b)*gauss(bank-58,103);
     let light=fade*Math.max(0,.33+ink*.73+.43*b)*milk;
     let shadow=fade*Math.max(0,.66+ink)*gauss(core,18+13*a);
     let ochre=fade*Math.max(0,.24+ink+.67*a2)*gauss(bank+75,39);
     const dust=6*(R()+R()-1)+9*a+5*b+ink*8+S(280,714,y)*8;
     p[k]=12+31*cloud+9*blue+92*light-23*shadow+72*ochre+dust;
     p[k+1]=25+39*cloud+69*blue+73*light-28*shadow+39*ochre+dust;
     p[k+2]=47+47*cloud+66*blue+57*light-26*shadow+28*ochre+dust;p[k+3]=255
   }
 }
 g.putImageData(pix,0,0);
 g.save();g.translate(125,135);
 let gaussian=()=>R()+R()+R()+R()-2;
 function speck(x,y,r,col,a){
   if(x>890)a*=1-.69*S(885,968,x);
   g.globalAlpha=clamp(a);g.fillStyle=col;
   if(r<.49){g.fillRect(x-r,y-r,2*r,2*r);return}
   g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
 }
 const gold=['#fbe29d','#fdf9ea','#f3c884','#badfdb','#daa961','#fff2c1'];
 for(let i=0;i<116;i++){
    let x=R()*1530-111,y=river(x)-11+gaussian()*135;
    let s=11+R()*59;
    stain(g,x,y,s*1.45,s*.51,gold[i%6],.013+.03*R(),-.52,.56,0);
    for(let j=0;j<112;j++){
       let r=.075+R()**5*.6,u=gaussian()*s;
       speck(x+u,y-.49*u+gaussian()*s*.45,r,gold[j%6],.11+.71*R())
    }
 }
 for(let i=0;i<16500;i++){
    let x=R()*1560-125,y=i<7300?R()*956-135:river(x)+gaussian()*124;
    let r=.18+R()**8*(i<340?.98:.53);
    speck(x,y,r,gold[i%6],.1+.68*R())
 }
 // Fine flecks pick up the wind of several long strands of gold leaf.
 for(let j=0;j<9;j++){
    let q=R()*.7,a=q*1124-172,b=a+339+R()*468,y0=-92+j*19;
    for(let i=0;i<612;i++){
       let x=mix(a,b,R()),z=river(x)+y0+28*sin(.016*x+.79*j);
       let y=z+gaussian()*(2+R()**2*41);
       speck(x,y,.13+.49*R()**3,gold[i%4],.6*R())
    }
 }
 g.restore();grain(g);slate=img;
 stars=Array.from({length:213},(_,j)=>{
    let x=R()*1360-40,y=R()*800-40;
    return [x,y,(j<16?3.5+R()*4.05:j<62?1.45+R()*2.42:.85+R()*.81),j<16?.35+R()*3.97:R()**2*2.9,R()*TAU,R()]
 });
 for(let [x,y,d] of [[148,313,1.02],[81,518,1.55],[421,99,3.11],[866,127,2.33],[268,506,2.92],[280,204,.58],[752,604,3.72],[933,365,1.95],[553,658,4.03]]){
    stars.push([x,y,6.6+R()*2.28,d,R()*TAU,R()])
 }
 drifting=Array.from({length:650},(_,i)=>{
    let x=R()*1470-135,y=river(x)+gaussian()*129;
    return [x,y,.15+.96*R()**2,R(),R()*TAU,gold[i%6]]
 });
 // Fixed independent seed for the first illustrated page.
 rs=777994456;
}
function atlasStars(t,end,z,shine){
 const drift=end?S(132.25,140,t):0,age=t-(end?129.7:110.4);
 let ox=21*drift,oy=66*drift;
 let clarity=end?.49+.39*S(133,137,t):.28+.68*shine;
 c.save();c.translate(ox,oy);
 const tt=age*.35;
 for(let [x,y,d,seed,f,col] of drifting){
   if(x>929)continue;
   let u=tt*(3.25+seed*8.6),X=x+u,Y=y-.54*u+3.01*sin(f+.43*tt);
   let a=.31+.26*sin(.89*age+f)+.23*seed;
   if(d<.28||a<.08)continue;
   c.globalAlpha=clamp(clarity*a);dot(X,Y,d,col)
 }
 c.globalAlpha=1;
 const gold='#eec184',milk='#ffefb9';
 let k=clamp(end?.08+.78*S(132,137.3,t):.27+.54*shine);
 const poleX=268,poleY=161;
 // Sector arcs and graduations echo the inked dials of a star scroll.
 for(let [r,a,b] of [[431,-.91,2.46],[438,-.91,2.46],[248,-1.66,3.03],[707,-1.5,1.68],[715,-.82,1.6]]){
   let ps=samples(296,u=>[poleX+r*cos(mix(a,b,u)),poleY+r*sin(mix(a,b,u))]);
   line(ps,gold,.66,(r<700?.34:.26)*k);
   if(r===438||r===715){
      c.beginPath();for(let i=0;i<240;i++){
        let v=TAU*i/240,s=cos(v),h=sin(v),d=i%6===0?12:4;
        if(poleX+r*s>879)continue;
        c.moveTo(poleX+r*s,poleY+r*h);c.lineTo(poleX+(r+d)*s,poleY+(r+d)*h)
      }
      c.lineWidth=.74;c.strokeStyle=gold;alp(.32*k,()=>c.stroke())
   }
 }
 for(let i=0;i<24;i++){
   let v=i*TAU/24-.14,x=cos(v),y=sin(v);
   line([[poleX+248*x,poleY+248*y],[poleX+708*x,poleY+708*y]],gold,.73,.125*k)
 }
 // The Dipper, Vega's triangle and Altair's three aligned stars. Their
 // figures borrow the old convention of hollow gold dots on ink lines.
 let figures=[
   [[55,184],[101,169],[127,134],[163,117],[204,80],[257,82],[247,120],[163,117]],
   [[194,423],[169,443],[196,468],[194,423]],
   [[233,536],[266,518],[303,492]]
 ];
 for(let j=0;j<figures.length;j++){
   let p=figures[j],u=S(j*.53,j*.53+1.6,age),count=p.length-1;
   for(let i=0;i<count;i++){
     let [x,y]=p[i],[x2,y2]=p[i+1],b=clamp(u*count-i);
     if(b>0)line([[x,y],[mix(x,x2,b),mix(y,y2,b)]],gold,1.02,(.19+.58*k)*b)
   }
   for(let i=0;i<(j===2?3:count);i++){
     let h=clamp(u*count-i+1),[x,y]=p[i];
     if(!h)continue;
     let r=j===0?2.2+(i%3)*.44:(i===1)=== (j===2)?3.8:2.2;
     let a=clamp(.9*k+.23+.13*cos(i+age*1.61))*h;
     glow(x,y,r*6,'#ffd486',.27*a);
     alp(a,()=>{
        dot(x,y,r+.84,gold);dot(x,y,r-.08,'#4a4c52');
        dot(x,y,r*.55,milk)
     })
   }
 }
 c.restore()
}

// 远岫与归帆。The last pullback brings the bottom edge of the scroll back
// into sight. A distant strand of roofs and sparse pines faces the stars.
function pigmentRidge(g,path,depth,tones,scale=.92,weight=.58){
 const [top,mid,foot,rim]=tones;
 let x0=path[0][0],x1=path.at(-1)[0],n=Math.ceil((x1-x0)/scale),pts=[],fissures=[];
 let phase=R()*5,phase2=R()*6,j=0,noise=0;
 for(let i=0;i<=n;i++){
   let x=mix(x0,x1,i/n);
   while(j+1<path.length-1&&x>=path[j+1][0])j++;
   let [a,u]=path[j],[b,v]=path[j+1],z=(x-a)/(b-a);
   noise=.72*noise+.28*(R()-.5);
   let undulation=scale*(4.3*cos(phase+.078*i)+2.8*sin(phase2+.181*i)+1.92*cos(.319*i+.3*phase)+1.44*sin(.678*i+phase)+noise*9.2);
   let y=mix(u,v,mix(z,smooth(z),.342))+undulation;
   pts.push([x,y]);
   if(i>0&&i<n&&(i%13===0||j>0&&path[j][0]>=x-scale)){
      fissures.push([x,y,(b-a)/(v-u+.001),i])
   }
 }
 let bottom=Math.max(...pts.map(p=>p[1]))+depth*1.92;
 g.save();contour(g,[...pts,[x1,bottom],[x0,bottom]]);g.clip();
 // Gradients follow the summits instead of a common horizontal baseline.
 for(let i=0;i<n;i+=6){
   let [x,y]=pts[i],width=8*scale;
   g.fillStyle=colour(g,x,y-3*scale,x+scale*3,y+depth,top,mid,foot);
   g.fillRect(x-.29*scale,y-45*scale,width,bottom-y+60*scale)
 }
 let sh=colour(g,x0,0,x1,0,'#f4cf880e','#062d4428','#f7e1a00a','#09324711');
 g.fillStyle=sh;g.fillRect(x0,0,x1-x0,bottom+77);
 for(let [x,y,s,i] of fissures){
   let l=(.16+R()*.8)*depth,bend=(s>0?-1:1)*(1.5+R()*9)*scale;
   // Dark clefts split down to fine dry bristle strokes.
   let edge=R()<.61?'#081d2a':'#d8af67';
   for(let m=0;m<5;m++){
      let r=R(),d=bend*(.71+r*1.8),a=x+scale*(m-2)*1.56,K=l*(1.4-.16*m);
      g.beginPath();g.moveTo(a,y+(R()-.7)*scale*6);
      g.bezierCurveTo(a+d*1.34,y+K*.24,a+d*.43,y+K*.33,a+d*.79,y+K*.55);
      g.bezierCurveTo(a+d*1.1,y+K*.72,a+2.1*d,y+.8*K,a+d*2.4,y+K);
      g.strokeStyle=colour(g,a,y,a+d,y+K,edge+'2d',edge+'15',edge+'00');
      g.lineWidth=scale*(m===0?2.96:.56+R());g.stroke()
   }
   for(let m=0;m<9;m++){
     stain(g,x+R()*22*scale-10*scale,y+R()*l,scale*(.48+R()*4),scale*(.8+R()*13),R()<.41?'#093c46':'#e2bc73',.036+.047*R(),-Math.atan2(bend,l),.6,0)
   }
   if(R()<.61){
      for(let k=0;k<9;k++){
        let [X,Y]=pts[Math.min(n,Math.max(0,i-5+Math.round(10*R())))];
        stain(g,X,Y+scale*4*R(),scale*(.51+R()*1.79),scale*(.39+R()),'#112d37',.48*R(),-.25,.38,0)
      }
   }
 }
 g.restore();
 g.beginPath();for(let p of pts)g.lineTo(...p);
 g.strokeStyle=rim;g.globalAlpha=weight;g.lineWidth=.94*scale;g.stroke();g.globalAlpha=1;
 for(let i=0;i<n-6;i+=9){
    if(R()<.54)continue;
    let p=pts[i];
    g.beginPath();g.moveTo(p[0],p[1]+.28*scale);
    for(let k=i+1;k<i+7;k++)g.lineTo(pts[k][0],pts[k][1]+(R()-.1)*.56*scale);
    g.lineWidth=.8*scale;g.strokeStyle='#f7da8a9b';g.stroke()
 }
 return pts
}
function littlePines(g,x,y,s,light=false){
 g.save();g.translate(x,y);g.scale(s,s);
 const dark=light?'#314e4a':'#0d2831';
 g.beginPath();g.moveTo(0,3);g.quadraticCurveTo(-1,-8,1,-15);
 g.quadraticCurveTo(2,-31,-5,-37);g.lineWidth=1.82;g.strokeStyle=dark;g.stroke();
 for(let i=0;i<6;i++){
   let v=R(),a=-10-i*5,b=(i%2?-1:1)*(8+R()*6)-.08*i*i;
   g.beginPath();g.moveTo(-.5,a);g.quadraticCurveTo(b*.55,a-2,b,a-6);
   g.lineWidth=1.04;g.strokeStyle=dark;g.stroke();
   for(let k=0;k<7;k++){
     let X=b+R()*13-6,Y=a-8+R()*3;
     stain(g,X,Y,3+R()*5,.9+R()*3,dark,.88,(v-.5)*.48,.63,0);
     stain(g,X,Y-1.3,2+R()*4,.59+R()*1.2,'#adb885',R()*.31,(v-.5)*.48,.51,0)
   }
 }
 g.restore()
}
function littleHall(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 g.fillStyle='#10282f';g.fillRect(-20,-13,40,15);
 for(let i=-17;i<18;i+=5){
    g.fillStyle=colour(g,0,-12,0,-2,'#996a35','#f7d38d','#c79653');
    g.fillRect(i,-12,3.29,10)
 }
 for(let [a,b] of [[0,-14],[0,-24]]){
    g.save();g.translate(a,b);
    if(b===-24)g.scale(.71,.66);
    g.beginPath();g.moveTo(-33,-6);g.bezierCurveTo(-23,0,-13,-3,0,-19);
    g.bezierCurveTo(14,-3,24,0,33,-6);g.lineTo(22,1);g.lineTo(-22,1);
    g.closePath();g.fillStyle='#102634';g.fill();g.strokeStyle='#d3ac68';g.lineWidth=.72;g.stroke();g.restore()
 }
 g.fillStyle='#0e2430';g.fillRect(-25,-1,50,4);
 g.restore()
}
// 垂云与烟村。The contour threaded by the travelling pen at 91 s keeps its
// actual proportions; pale stairs of cinnabar and azurite stand behind it.
function hills(g){
  g.save();g.translate(0,-184);
  let terr=[[ -172,128],[-152,121],[-145,93],[-139,86],[-133,70],[-126,86],[-116,75],[-102,87],[-96,67],[-88,76],[-78,46],[-71,53],[-62,41],[-57,49],[-52,72],[-44,63],[-37,75],[-29,47],[-25,57],[-16,30],[-8,46],[-3,45],[1,59],[7,52],[16,74],[23,61],[28,52],[34,65],[40,74],[45,91],[58,76],[67,92],[76,86],[88,95],[103,104],[118,114],[145,70]];
  let d=[[ -172,137],[-155,125],[-148,127],[-134,106],[-128,114],[-114,94],[-101,99],[-89,80],[-84,54],[-75,72],[-68,68],[-64,81],[-55,97],[-45,74],[-36,79],[-26,51],[-17,69],[-12,68],[-5,79],[2,78],[9,68],[22,92],[30,81],[39,99],[53,83],[61,89],[69,70],[77,87],[92,100],[113,113],[132,126],[145,124]];
  g.save();g.beginPath();
  g.moveTo(-172,0);g.lineTo(145,0);g.lineTo(145,105);
  g.bezierCurveTo(102,138,-104,169,-172,125);g.closePath();g.clip();
  let sun=g.createRadialGradient(47,42,7,47,42,46);
  sun.addColorStop(0,'#ffe9b5a2');sun.addColorStop(1,'#eac69b00');g.fillStyle=sun;g.fillRect(1,-4,92,91);
  g.beginPath();g.arc(47,42,13,0,TAU);g.fillStyle='#f9e3ac';g.fill();g.strokeStyle='#f0cf8c';g.lineWidth=.8;g.stroke();
  for(let i=0;i<56;i++)stain(g,38+R()*38,47+R()*11,7+R()*26,.66+R()*3,'#fbe4a7',.17,-.041,.37,0);
  pigmentRidge(g,terr,54,['#49787a','#97ad86','#c4bc88','#fade9e'],.37,.86);
  pigmentRidge(g,d,53,['#185561','#418880','#a1ae7f','#f7d997'],.37,.84);
  for(let i=0;i<90;i++){
     let x=R()*238-115,y=93+21*cos(x*.028)+R()*32;
     stain(g,x,y,6+R()*36,.4+R()*3.2,'#eed7ad',.13,-.014,.54,0)
  }
  let close=[[-154,126],[-129,117],[-124,104],[-116,112],[-109,85],[-106,92],[-94,85],[-86,101],[-71,114],[-65,129],[-56,122],[-45,95],[-39,113],[-25,122],[-19,116],[-2,133],[16,118],[24,102],[34,108],[44,95],[54,101],[73,83],[82,94],[93,114],[124,124]];
  pigmentRidge(g,close,39,['#185064','#5d9385','#a4b38c','#fae3a0'],.36,.92);
  g.restore();
  for(let i=0;i<97;i++){
     let x=R()*246-121,y=136+R()*16-15*(x/120)**2;
     stain(g,x,y,12+R()*39,.4+R()*3.3,'#d4cb92',.12,-.051,.62,0)
  }
  littleHall(g,60,102,.31);
  for(let [x,y,s] of [[49,103,.25],[45,102,.33],[39,107,.14],[73,103,.34],[-114,106,.32],[-108,110,.23]])littlePines(g,x,y,s,true);
  let project=(x,y)=>[.165*(x-4164),102+.142*y-.033*(x-4000)+.000038*(x-3930)**2];
  let trail=wayArt.A.filter(pt=>pt[2]>=89.9&&pt[2]<=95.48).map(([x,y])=>project(x,y));
  g.beginPath();for(let p of trail)g.lineTo(...p);
  g.strokeStyle=colour(g,-126,0,131,0,'#ffedb500','#ffedb5f0','#fae8befe','#e9d39900');g.lineWidth=4.29;g.stroke();
  g.strokeStyle=colour(g,-125,0,132,0,'#af1c0c00','#bf2a18','#bb2712','#bc1e0b','#ae280b','#af310d00');g.lineWidth=2.34;g.stroke();
  for(let a of [.209785,.543119,.876452]){
     g.beginPath();for(let p of samples(17,u=>project(...wayArt.knot(a-.019+u*.038))))g.lineTo(...p);
     g.strokeStyle='#f5e0aa';g.lineWidth=3.68;g.stroke();
     g.strokeStyle='#b82914';g.lineWidth=2.24;g.stroke()
  }
  g.restore()
}
// 海不扬波。Fine lines, deliberately broken like dry gold leaf.
function oldSea(g){
  for(let j=0;j<21;j++){
    let x=R()*530-259,y=R()*396-193,l=67+R()*112;
    for(let i=0;i<4+R()*4;i++){
       let col=i%4===0?'#ffd092':'#d7eac1';
       let paint=colour(g,x,y,x+l,y,col+'00',col+(j%4===1?'9a':'66'),col+'00');
       g.beginPath();
       for(let k=0;k<=94;k++){
          let u=k/94,Y=y+2.18*i+2.9*sin(u*TAU+1.86*j)+4*cos(3.65*u+j)-8*u;
          g.lineTo(x+u*l,Y)
       }
       g.lineWidth=.55+.28*R();g.strokeStyle=paint;g.stroke()
    }
  }
  for(let [x,y,z] of [[131,59,.67]]){
    g.save();g.translate(x,y);g.scale(z,z);
    g.beginPath();g.moveTo(-3,0);g.quadraticCurveTo(0,-7,-5,-22);g.quadraticCurveTo(-13,-16,-14,-2);
    g.closePath();g.fillStyle='#f2cf8dab';g.fill();
    g.beginPath();g.moveTo(-2,-25);g.lineTo(-2,2);g.moveTo(-21,0);g.quadraticCurveTo(-6,7,12,2);
    g.strokeStyle='#dbb87cbb';g.lineWidth=.87;g.stroke();g.restore()
  }
}
// 月中桂。A sprig of tea-coloured osmanthus reuses the pale lunar wash.
 // Project brush outlines onto a circular page. All edges are drawn in pigment.
 function mapLands(g){
    function project(lon,lat){
       let d=(lon-91)*pi/180,b=lat*pi/180,h=.365;
       let x=cos(b)*sin(d),y=-cos(h)*sin(b)+sin(h)*cos(b)*cos(d),z=sin(h)*sin(b)+cos(h)*cos(b)*cos(d);
       let k=z<0?251/Math.hypot(x,y):251;return [k*x,k*y]
    }
    function rough(P,amp){
       let r=[];
       for(let i=0;i<P.length;i++){
          const [x,y]=P[i],[a,b]=P[(i+1)%P.length],L=Math.hypot(a-x,b-y),N=Math.ceil(L/1.43);
          let q=0;
          for(let j=0;j<N;j++){
             const t=j/N;q=q*.67+(R()-.5)*amp;
             r.push([mix(x,a,t)+q*(b-y)/L,mix(y,b,t)-q*(a-x)/L])
          }
       }
       return r
    }
    let lake=false;
    function land(points){
       let coords=points.split(' ').map(p=>p.split(',').map(Number));
       if(coords[0][0]<-25)return;
       let pts=rough(coords.map(([x,y])=>project(x,y)),2.25);
       if(!lake){
         for(let b=0;b<3;b++){
            contour(g,pts.map(([x,y])=>[x+(R()-.5)*2,y+(R()-.5)*2]));
            g.lineWidth=[10,4,.92][b];g.strokeStyle=['#7cafab24','#b1d0b237','#fce8c1a1'][b];g.stroke()
         }
       }
       contour(g,pts);
       g.fillStyle=lake?'#285267':colour(g,-40,-218,17,184,'#548d81','#8dae86','#b0ab73','#79a07c','#c2aa68');g.fill();
       g.strokeStyle='#374d31a2';g.lineWidth=.9;g.stroke();
       if(lake||coords.length<8)return;
       g.save();g.clip();
       let n=coords.length>50?980:186;
       for(let i=0;i<n;i++){
          let x=R()*490-245,y=R()*450-225;
          const w=2+R()**2*49;
          stain(g,x,y,w,w*(.28+R()*.63),['#1d5842','#e1c791','#346958','#d6c88b','#285b4d'][i%5],.04+.115*R(),R()*.58-.29,.5)
       }
       for(let [x,y,r,h,col] of [[-91,-69,65,41,'#ceb17c'],[76,-65,43,69,'#659475'],[-64,28,34,36,'#709468'],[-204,-38,75,80,'#d6ab6c'],[162,155,80,24,'#d1ae73']]){
          for(let j=0;j<5;j++)stain(g,x+R()*12,y+R()*7,r*(1-R()*.4),h,col,.16,-.2,.31)
       }
       scatter(g,0,0,246,n*2,['#f0d3a0','#25534b'],2.8,.21);
       contour(g,pts);g.lineWidth=4;g.strokeStyle='#31584e41';g.stroke();
       g.lineWidth=1;g.strokeStyle='#edd59879';g.stroke();
       g.restore()
    }
   land('-10,36 -9,43 -2,43 -5,48 2,49 10,56 13,55 9,58 5,60 12,66 25,71 32,70 42,67 52,69 58,68 66,69 66,73 69,73 71,66 73,72 81,73 86,74 94,77 105,77 116,73 128,73 133,71 141,73 149,72 160,70 168,69 174,70 181,68 181,63 176,64 171,60 162,58 162,54 158,51 156,55 162,61 157,61 149,59 142,59 138,54 141,52 135,43 132,42 130,43 129,39 126,37 126,40 124,40 120,39 122,41 118,39 119,37 123,37 120,35 122,31 120,27 117,24 113,22 111,22 110,20 109,22 107,21 106,19 109,14 109,11 105,8 104,10 103,12 101,13 100,11 99,10 103,4 104,1 101,2 99,6 98,8 99,15 97,16 95,15 93,19 90,22 87,21 84,18 81,16 80,13 80,10 77,8 76,10 73,17 73,20 70,21 69,23 68,24 66,25 61,25 58,26 56,27 52,27 48,30 50,26 52,24 55,25 56,26 57,24 60,22 58,18 53,16 49,14 44,12 42,16 40,20 38,24 35,28 33,28 35,32 36,36 30,36 26,39 26,41 23,40 24,37 21,37 19,42 14,45 15,41 18,39 15,38 11,43 8,44 4,43 -1,39')
   land('-17,15 -16,25 -10,30 -6,36 6,37 11,37 12,33 20,30 25,32 32,31 35,25 39,16 43,12 51,12 49,7 43,1 41,-2 40,-11 36,-17 35,-22 31,-29 25,-34 18,-35 14,-30 12,-19 10,-10 9,3 6,5 -5,5 -10,7')
   land('48,-13 50,-12 49,-19 46,-25 44,-24 44,-18')
   land('113,-22 116,-20 121,-18 122,-15 125,-14 128,-15 132,-11 136,-12 136,-15 141,-17 143,-11 146,-17 151,-22 154,-28 151,-35 147,-39 142,-38 137,-34 134,-32 129,-31 124,-33 116,-35 114,-30')
   for(let p of ['144,-40 148,-41 146,-44','80,10 82,7 80,6','109,19 110,20 111,18 109,18','120,22 122,25 121,22','95,6 100,4 105,-2 106,-6 102,-4 99,0','105,-6 115,-8 114,-9 110,-8','109,2 114,4 117,7 119,5 117,1 116,-4 111,-3','119,-5 120,1 124,2 121,0 123,-4 121,-2 120,-6','130,-1 134,-1 135,-3 138,-2 145,-5 151,-10 142,-8 139,-9 136,-5 132,-4','125,39 127,41 130,37 129,35 126,34','129,34 130,31 132,33 135,34 140,35 142,40 140,42 139,38 136,36','141,42 142,45 146,44 144,42','141,46 143,54 145,50 143,46','119,18 122,19 123,13 121,14','123,11 127,8 126,6 122,7','167,-45 173,-41 172,-44 167,-47','173,-41 176,-37 178,-38','-8,50 -5,58 0,53','-180,66 -165,65 -152,70 -140,69 -126,61 -117,57 -123,49 -126,43 -116,31 -108,23 -94,17 -80,9 -89,14 -94,22 -82,29 -80,24 -78,35 -70,42 -54,51 -60,56 -72,63 -90,65 -100,73 -124,74 -158,71 -180,69','-81,9 -69,12 -52,4 -34,-7 -44,-23 -56,-35 -68,-55 -74,-40 -72,-15 -82,-5'])land(p);
   lake=true;for(let p of ['47,47 50,48 54,45 52,40 53,37 50,37 49,42','28,41 32,45 37,45 41,42 37,41','104,52 110,56 108,53','16,58 23,64 25,60 30,60 21,55'])land(p);

 }
 // These silhouettes, the three-petal summit and even individual plum blossoms
 // are sampled from the preceding shots before the celestial page is painted.
 let plumPage;
 function plumBook(){
    // Paint beyond the globe, in local coordinates, so branches overlap the sky.
    let [img,g]=ground(252,266,3);g.translate(343,266);
    let [x0,y0]=[-194,-123],a=-.87,scale=.108;
    const project=(x,y)=>[x0+scale*((x-2430)*cos(a)-y*sin(a)),y0+scale*((x-2430)*sin(a)+y*cos(a))];
    let halo=g.createRadialGradient(-252,-166,0,-252,-166,77);
    halo.addColorStop(0,'#eec58a6b');halo.addColorStop(1,'#d6ab6300');g.fillStyle=halo;g.fillRect(-335,-252,169,162);
    for(let i=0;i<6;i++){
       g.beginPath();g.arc(x0,y0,16+i*5,-1.66-.21*i,2.19-.07*i);
       g.strokeStyle=['#f7d192d0','#ffdfac94','#e9bd68bf'][i%3];g.lineWidth=.71+.29*sin(i*4);g.stroke()
    }
    let paths=[wayArt.B.filter(pt=>pt[2]>68.49),...wayArt.limbs];
    for(let j=0;j<paths.length;j++){
       let path=paths[j];
       if(path.length<2)continue;
       let w=j===0?3.74:j<4?2.19:Math.min(1.24,path[0][3]*.48);
       let pts=path.map(([x,y])=>project(x,y));g.beginPath();
       for(let p of pts)g.lineTo(...p);
       g.lineWidth=w+.91;g.strokeStyle='#e6bc8285';g.stroke();
       let left=[],right=[];
       for(let i=0;i<pts.length;i++){
          let b=pts[i],q=pts[Math.max(0,i-1)],z=pts[Math.min(i+1,pts.length-1)];
          let [u,v]=unit(q,z),k=w*(.51+.04*sin(i*.085))*(1-.77*i/pts.length);
          left.push([b[0]+k*v,b[1]-k*u]);right.push([b[0]-k*v,b[1]+k*u])
       }
       contour(g,[...left,...right.reverse()]);g.fillStyle='#2c201c';g.fill()
    }
    for(let [x,y,,r,rot,m] of wayArt.flowers){
       let [u,v]=project(x,y),d=r*(.206+.106*m);
       stain(g,u,v,d*1.63,d*1.52,'#e4b098',.27,rot,.48,.35);
       for(let k=0;k<4;k++){
         let a=rot+k*1.571;
         stain(g,u+d*.54*cos(a),v+d*.54*sin(a),d*.65,d*.58,m<.44?'#c52019':m<.78?'#d8412f':'#e97f6a',.92,a,.43,0)
       }
       if(d>1.11)stain(g,u,v,.35,.35,'#ffce8d',.9,rot,.29,0)
    }
    plumPage=img
 }

 function worldPage(){
    let [img,g]=ground(508,508,3);
    g.translate(254,254);g.fillStyle=colour(g,-135,-205,103,178,'#80aba7','#387c88','#214964');g.fillRect(-254,-254,508,508);
    for(let i=0;i<510;i++){
       let w=4+R()**2*84;
       stain(g,R()*508-254,R()*508-254,w,w*(.16+R()*.46),['#447a88','#0d2649','#3d6f89','#183958'][i%4],.045+R()*.102,-.16+R()*.23,.5,.7)
    }
    for(let i=0;i<58;i++){
       let x=R()*490-245,y=R()*412-206;
       for(let j=0;j<4;j++){
         let w=(5+39*R());g.beginPath();
         g.moveTo(x,y);g.quadraticCurveTo(x+.7*w,y-.23,w+x,y-.88);
         g.lineWidth=.2+.76*R();g.strokeStyle='#bce2cb45';g.stroke();x+=R()*9-4.5;y+=R()*2.74
       }
    }
    oldSea(g);mapLands(g);hills(g);plumBook();
    // The boat that drifted from the poem is on the same ocean.
    const page=c;
    try{c=g;riverSkiff(-87,97,.403,29.66,.974)}finally{c=page}
    grain(g);earth=img;
 }
 // The illustrated globe belongs to the scroll at 109 s. In the final
 // orbit a separate globe carries only coastlines, water, ice and high cloud.
 function orbitalPage(){
    rs=717138;
    const [img,g]=ground(508,508,3);
    g.translate(254,254);
    g.fillStyle=colour(g,-175,-187,167,228,'#82b9b8','#347f92','#1d536f','#132f50');
    g.fillRect(-254,-254,508,508);
    for(let i=0;i<1030;i++){
       const w=4+67*R()**2;
       stain(g,508*R()-254,508*R()-254,w,w*(.16+.36*R()),
         ['#438196','#0e2d54','#61a29f','#12395e'][i%4],.036+.115*R(),.38*R()-.18,.62,0);
    }
    mapLands(g);
    // Bands of atmospheric vapour curl and foreshorten at the limb.
    const curl=(x,y)=>[x*sqrt(Math.max(.001,1-(y/254)**2)),y];
    for(let [cx,cy,rx,ry,phase] of [[-106,-169,197,40,.5],[159,-120,93,29,2.4],
      [23,196,231,26,.85],[-152,101,97,18,1.33],[154,75,116,20,2.29],
      [-65,-37,114,17,-1.1],[147,-13,88,16,.2],[-4,-229,262,22,-2.8]]){
       for(let i=0;i<510;i++){
          let q=2*R()-1,u=1-q*q,y=cy+ry*(.35*cos(5*q+phase)+.67*sin(2.83*q+phase)+(R()+R()-1)*u*.8);
          let x=cx+rx*q, [a,b]=curl(x,y);
          if(abs(x)>252||abs(y)>250)continue;
          let w=1.2+19*R()**2,h=.45+w*(.05+.24*R());
          let slope=(ry/rx)*(1.9*cos(2.83*q+phase)-1.75*sin(5*q+phase));
          stain(g,a,b,w,h,i%3?'#fffbde':'#ddf6ff',(.033+.18*R())*u,Math.atan(slope),.71,0)
       }
    }
    for(let i=0;i<360;i++){
       let a=.025*i,z=30*(1-i/360),x=163+z*cos(a),y=21+.81*z*sin(a);
       stain(g,x+4*R(),y+3*R(),1+R()*4,.36+R()*1.9,'#fbffea',.18*R(),a+1.57,.6,0)
    }
    const rim=g.createRadialGradient(0,0,202,0,0,252);
    rim.addColorStop(0,'#72bee900');rim.addColorStop(.8,'#9eeaff19');rim.addColorStop(.97,'#baf4ff62');rim.addColorStop(1,'#e2f8efc9');
    g.fillStyle=rim;g.fillRect(-254,-254,508,508);
    grain(g);orbitalEarth=img
 }
 function brightMoon(){
    let [img,g]=ground(128,128,4);
    g.translate(64,64);g.fillStyle=colour(g,-35,-46,38,49,'#fcf5e3','#fbf0d3','#edd7ad');g.fillRect(-64,-64,128,128);
    for(let [x,y,w,h,t] of [[-24,-15,21,29,-.85],[-3,29,20,11,-.56],[29,-19,15,10,-.86]]){
       for(let i=0;i<7;i++)stain(g,x+R()*5,y+R()*6,w*(.53+R()*.53),h*(.4+R()*.68),'#9a7750',.031,t,.68,.5)
    }
    for(let i=0;i<32;i++)stain(g,R()*120-60,R()*120-60,R()*30,R()*17,'#fffbea',.14,-.6,.45,0);
    for(let [x,y,w,h] of [[-22,-5,19,24],[-12,-26,18,11],[18,-12,10,11],[34,-20,7,6],[10,7,12,7],[-17,17,11,9]]){
      for(let j=0;j<18;j++)stain(g,x+(R()-.5)*w,y+(R()-.5)*h,w*(.34+.43*R()),h*(.45+.46*R()),'#826948',.024+.043*R(),R(),.54,0)
    }
    for(let j=0;j<72;j++){
      const x=120*R()-60,y=120*R()-60,r=.35+3.31*R()**4;
      stain(g,x+.5,y+.64,r,r,'#fff9d9',.59,0,.22,0);
      stain(g,x,y,r,r,'#9c7954',.23,0,.21,0)
    }
    grain(g);moon=img
 }
 function sparkle(x,y,r,shade,a){
   if(a<=.001)return;
   c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+r*.065,y-r*.11,x+r*.78,y);
   c.quadraticCurveTo(x+r*.065,y+r*.105,x,y+r);
   c.quadraticCurveTo(x-r*.065,y+r*.105,x-r*.78,y);
   c.quadraticCurveTo(x-r*.065,y-r*.105,x,y-r);
   c.fillStyle=shade;c.globalAlpha=a;c.fill();c.globalAlpha=1
 }
 // The stars, the day wash and the atmosphere all follow the two sung swells.
 function gleam(t){
    return .45*S(112.35,113.4,t)+.55*S(113.8,114.95,t)
 }
 function tributeSparks(t,second,z,shine){
   const age=second?t-132.1:t-111.65;
   const sx=second?811:226,sy=second?130:341,u=S(.1,2.5,age);
   const a=(.86+.14*shine)*(1-z)*u;
   if(a<.002)return;
   for(let [j,[x,y,r]] of [[-38,28,20],[29,-34,29],[58,22,9],[-58,-27,11]].entries()){
     let f=S(.12+j*.27,1.06+j*.39,age);if(!f)continue;
     let radius=r*.33*(.95+.18*cos(age*3.4+j)),h=radius*.57;
     let X=sx+x+5*u,Y=sy+y+4*u;
     alp(a*f,()=>{
       const p=V.curve([0,-radius],[.46,-1,1,-.5,h,0],[1,.5,.46,1,0,radius],[-.46,1,-1,.5,-h,0],[-1,-.5,-.46,-1,0,-radius]);
       line(p.map(([dx,dy])=>[dx+X,dy+Y]),'#ffdf9d',.84,.94);dot(X,Y,1.21,'#fff1c9');
       glow(X,Y,r*.86,'#fcd395',.31)
     })
   }
 }
 function sky(t,second,z,shine){
    let dt=t-(second?129.26:109.93),drift=second?S(132.25,140,t):0;
    c.drawImage(slate,-125+21*drift,-135+66*drift,1560,956);
    if(!second)alp(.34*(1-shine),()=>{
       c.fillStyle='#081428';c.fillRect(0,0,1280,720)
    });
    atlasStars(t,second,z,shine);
    // Return of the four sparks signed inside the first circle.
    tributeSparks(t,second,z,shine);
    let j=0;
    for(let [x,y,r,on,phase,d] of stars){
       let initial=((j++)%13===2),u=on/4.34;
       let life=second?dt-.36*on:shine-.78*u;
       let k=second?S(0,.55,life):S(-.003,.21,life);
       if(!k&&!initial)continue;
       let X=x+dt*(.43+d)+21*drift,Y=y+dt*.39+66*drift;
       X+=(X-592)*z*.52;Y+=(Y-357)*z*.46;
       let quiet=1-.91*S(816,903,X);
       let bloom=gauss(life-(second?.54:.19),second?.19:.072);
       let a=(.68+.28*sin(2.28*t+phase)+.37*bloom)*k;
       let size=(1+.11*sin(phase+2.91*t)+.62*bloom)*r*k;
       if(initial){size=Math.max(.43*r,size);a=Math.max(.22,a)}
       a=clamp(a)*quiet;
       if(size>4)glow(X,Y,size*1.62,'#fdedc9',a*.142*S(4,8,size));
       sparkle(X,Y,size*quiet,d>.42?'#fff2cc':'#d7f2ff',a)
    }

 }
// The cloud front is evaluated on a small continuous alpha field. The same
 // field chooses pale or dark ink for every glyph during a crossing.
 let veil,inkField;
 function tide(t,x,y){
    if(t<109.3)return 0;
    if(t<111.1){
       const dx=x-592,dy=y-357,r=sqrt(dx*dx+dy*dy),a=Math.atan2(dy,dx);
       const q=(t-109.3)/1.8,h=S(-.3,1,cos(a+.185));
       const bloom=24*sin(4*a-.4)+15*cos(7*a+1.6)+8*sin(9*a+.8);
       const wet=251-344*S(.025+.142*h,.602+.044*h,q)+bloom*.63*S(0,1,r/193);
       const outer=266+764*S(.331-.115*h,.99-.153*h,q)+bloom*.85;
       return S(-54,49,r-wet)*S(-61,61,outer-r)*S(.005,.227+.18*h,q)
    }
    if(t<114.4)return 1;
    if(t<116.3){
       let q=S(114.4,116.3,t),a=x*.00636+q*.44;
       let front=895-1104*q+52*cos(a+.91)+22.4*sin(2.23*a-.73)+13*sin(3.65*a+.04);
       return S(-97,99,front-y)
    }
    if(t<128.6)return 0;
    if(t<130.5){
       let u=(t-128.6)/1.9,dx=x-570,dy=y-358,r=sqrt(dx*dx+dy*dy);
       let a=Math.atan2(dy,dx)-u*.68+.0026*r;
       let bloom=(56*sin(3*a-.29)+19*cos(5*a+.06)+13*sin(8*a+.32))*S(0,280,r);
       let radius=990*(.49*u+.51*smooth(u))+bloom;
       return S(-88,88,radius-r)*S(0,.22,u)
    }
    return 1
 }
 function night(t,x,y){
   let k=tide(t,x,y);
   return S(.46,.70,k)
 }
 function tint(t,fn){
    if((t>=111.1&&t<=114.4)||t>=130.5){fn();return}
    if(!veil){
       veil=createCanvas(W,H).getContext('2d');veil.scale(sc,sc);
       veil.lineCap=veil.lineJoin='round';
       let q=createCanvas(320,180).getContext('2d');
       inkField=[q,q.createImageData(320,180)]
    }
    let [q,f]=inkField,p=f.data;
    for(let j=0,i=3;j<180;j++)for(let k=0;k<320;k++,i+=4)p[i]=255*tide(t,k*4+2,j*4+2);
    q.putImageData(f,0,0);
    let save=c;c=veil;c.save();c.clearRect(0,0,1280,720);
    fn();c.globalCompositeOperation='destination-in';c.globalAlpha=1;
    c.drawImage(q.canvas,0,0,1280,720);c.restore();c=save;c.drawImage(veil.canvas,0,0,1280,720)
 }

 // A single feathered terminator follows the normal to the sphere. The light
 // stays at upper left even when the paper underpainting turns.
 function volume(lunar){
    let s=lunar?384:978,sheet=createCanvas(s,s),g=sheet.getContext('2d'),img=g.createImageData(s,s),p=img.data;
    for(let y=0;y<s;y++)for(let x=0;x<s;x++){
       let i=(y*s+x)*4,u=(2*x+1)/s-1,v=(2*y+1)/s-1;
       let z=sqrt(Math.max(0,1-u*u-v*v)),key=-.637*u-.57*v+.518*z;
       let shade=(lunar?.009:.266)*(1-S(-.45,.52,key))+(lunar?.009:.031)*(1-z)**2;
       let lit=(lunar?.086:.13)*S(.36,1,key);
       let a=shade+lit,blend=a>0?lit/a:0;
       p[i]=mix(lunar?164:27,255,blend);p[i+1]=mix(lunar?124:54,240,blend);
       p[i+2]=mix(lunar?89:78,lunar?186:194,blend);p[i+3]=255*a
    }
    g.putImageData(img,0,0);return sheet
 }
 function paintDisk(x,y,r,img,ang,shine,fade=1){
    if(r<.03)return;
    let lunar=img===moon;
    let outer=lunar?1.55:1.15,haloAlpha=(lunar?.18:.21)*shine*fade;
    c.save();c.translate(x,y);
    c.beginPath();c.arc(0,0,r,0,TAU);c.save();c.clip();
    let size=(lunar?64/62:254/251)*r;
    c.save();c.rotate(ang);c.drawImage(img,-size,-size,size*2,size*2);c.restore();
    c.drawImage(lunar?moonShade:earthShade,-r,-r,2*r,2*r);
    if(!lunar){
       c.fillStyle='#1b364e';c.globalAlpha=.135-.115*shine;
       c.fillRect(-r,-r,2*r,2*r)
    }
    c.restore();
    // The faint mineral edge marks the circumference on both sheets.
    for(let j=0;j<2;j++){
       let rad=r+(j?2.13:-.52);
       if(rad<=0)continue;
       let pts=samples(360,u=>{
          let a=TAU*u,k=rad+.24*sin(5*a)+.21*cos(11*a);
          return [k*cos(a),k*sin(a)]
       });
       line(pts,lunar?(j?'#b74f33':'#e8b972'):(j?'#e4c184':'#242c2a'),j?.83:1.54,fade*(j?.73:.86))
    }
    if(haloAlpha>.0001){
       let far=outer*r,halo=c.createRadialGradient(0,0,0,0,0,far);
       let col=lunar?'#ffe1a5':'#c9e7ec';
       for(let [u,a] of [[.91,'00'],[.975,'41'],[1,'ff'],[mix(1,outer,.21),'ad'],[mix(1,outer,.61),'3a'],[outer,'00']]){
           halo.addColorStop(u/outer,col+a)
       }
       c.globalAlpha=haloAlpha;c.fillStyle=halo;c.fillRect(-far,-far,2*far,2*far)
    }
    if(img===earth&&r<821){
       c.globalAlpha=1-S(420,821,r);c.rotate(ang);c.scale(r/251,r/251);
       c.drawImage(plumPage,-343,-266,252,266)
    }
    c.restore()
 }
function first(t){
    if(t<=109.3||t>=116.3)return;
    const f=S(109.86,111.82,t),z=S(114.4,115.56,t),r=(251-8*f)*pow(2300/243,z);
    let x=592+58*z,y=357-6*f+(455-108)*z+r-251+8*f;
    const top=y-r,angle=.044*S(109.6,112.4,t)+.051*S(112.4,115.74,t);
    tint(t,()=>{
       const shine=gleam(t);
       sky(t,false,z,shine);
       paintDisk(x,y,r,earth,angle,shine,1-S(114.82,115.11,t))
    });
    // The same upper arc continues underneath the receding mist. Its
    // curvature and projected tangent converge on the next ink stroke.
    if(t>114.82&&t<115.55){
       let f=S(114.82,115.11,t),m=S(115.245,115.55,t);
       let P=station(voyage.camera(t));
       let pts=samples(360,u=>{
         let d=(u*2-1)*Math.min(r*.985,696);
         let base=P(x+d,second.baseline(x+d));
         return [mix(x+d,base[0],m),mix(top+r-Math.sqrt(r*r-d*d),base[1],m)]
       });
       line(pts,black,1.43+.67*f,f)
    }
 }
 // Peel the outermost annual ring into the orbit. The two ends touch
 // the red tip and its tangent exactly at launch.
 function tiltRing(t){
    if(t<=128.65||t>=131.2)return;
    const u=S(128.69,130.1,t),alpha=S(128.65,129.34,t)*(1-S(130.09,131.2,t));
    let z=voyage.camera(t)[2];
    for(let j=0;j<2;j++){
       const pts=samples(194,q=>{
          let a=1.84-(j+q)*pi,b=282*z*(1+(.012*sin(3*a)+.005*cos(7*a))*(1-u));
          let [x,y]=ellipse((1.84-a)/2.245);
          return [mix(570+b*cos(a),x,u),mix(358+b*.965*sin(a),y,u)]
       });
       line(pts,j?'#f4d291':'#f89d76',1.76-.49*u,alpha*.64)
    }
 }

 // The orbit drawn by the brush and the one travelled by the moon share
 // their geometry. Angles decrease in screen space, including during the curl.
 const launch=129.85,touch=131.25,lift=132.25;
 const radius=55.6;
 function ellipse(q){
    let a=mix(1.84,-.405,q),u=345*cos(a);
    return [480+u,293+130*sin(a)-.20*u]
 }
 function unit(A,B){
    let x=B[0]-A[0],y=B[1]-A[1],d=Math.hypot(x,y)||1;
    return [x/d,y/d]
 }
 const contact=ellipse(1),T=unit(ellipse(1-.00001),ellipse(1+.00001));
 const anchor=[contact[0]+radius*T[1],contact[1]-radius*T[0],radius+1.7];
 const blue=[388,381,164];
 const initialAngle=Math.atan2(contact[1]-anchor[1],contact[0]-anchor[0]);
 const e=.564,tilt=.19,omega=2.07;
 const w0=Math.atan(((anchor[1]-blue[1])/(anchor[0]-blue[0])+tilt)/e);
 const distances=[-166,(anchor[0]-blue[0])/cos(w0)-166];
 function plane(w){return e*sin(w)-tilt*cos(w)}
 const cx=blue[0]-distances[0]*cos(w0),cy=blue[1]-distances[0]*plane(w0);
 // A dolly tracks the rising barycentre. Every previously laid mark is
 // projected with the camera of this frame as well, including the old ellipse.
 function elapsed(t){
    let a=Math.max(0,t-lift)-Math.max(0,t-137.6)**2*.206;return a-.216*(1-exp(-a/.216))
 }
 function camera(t){
    let p=elapsed(t),pull=1-exp(-.87*p);
    return {p,k:1+.266*pull,dy:218*pull}
 }
 function flight(p,cam,j){
    let w=w0-omega*p-.017*p*p,s=1/(cam.k+.166*p),a=distances[j]*s;
    let x=cx-23*p+a*cos(w);
    let y=cy+cam.dy-136*p*s+a*plane(w);
    let r=(j?anchor[2]:blue[2])*s*(1+(j?.038:-.027)*(sin(w)-sin(w0)));
    return [x,y,r]
 }
 function orbit(t,cam,j){
    if(t>=lift)return flight(cam.p,cam,j);
    if(j)return anchor;
    const s=S(launch,lift,t);
    return [mix(570,blue[0],s),mix(358,blue[1],s),mix(240-34*S(128.6,129.85,t),blue[2],s)]
 }
 function roll(t){
    return 1-cos(clamp((t-launch)/(touch-launch))*pi*.5)
 }
 function winding(t){
    let s=clamp((t-touch)/(lift-touch));
    let v=2.245*Math.hypot(345*sin(-.405),130*cos(-.405)+69*sin(-.405))*pi/(2*(touch-launch));
    let m=v/(radius*TAU*2.32);
    return s*(m+(3-2*m)*s+(m-2)*s*s)
 }
 function spiral(q){
    let a=initialAngle-2.32*TAU*q;
    let r=radius*(1-.955*S(0,1,q));
    return [anchor[0]+r*cos(a),anchor[1]+r*sin(a)]
 }
 function trail(t,cam,j){
    const pts=[];
    let base=flight(0,cam,j),f=unit(base,flight(.0001,cam,j));
    if(j){
       // As the luminous disk covers the coil, fair the endpoint under it to
       // the outgoing tangent, keeping the entire incoming stroke in view.
       let q=roll(t),a=S(lift,lift+.295,t);
       let enter=.275,p0=ellipse(enter),d=unit(p0,ellipse(enter+.00001));
       let p1=[p0[0]+181*d[0],p0[1]+181*d[1]];
       let p2=[anchor[0]-93*f[0],anchor[1]-93*f[1]];
       let n=Math.max(2,Math.ceil(q*240));
       for(let i=0;i<=n;i++){
          let l=q*i/n,[x,y]=ellipse(l),s=clamp((l-enter)/(1-enter));
          if(s>0&&a>0){
             let b=1-s;
             let at=k=>p0[k]*b*b*b+3*p1[k]*b*b*s+3*p2[k]*b*s*s+anchor[k]*s*s*s;
             x=mix(x,at(0),a);y=mix(y,at(1),a)
          }
          pts.push([cx+(x-cx)/cam.k,cy+cam.dy+(y-cy)/cam.k])
       }
       if(t>touch&&t<lift){
          let w=winding(t),m=Math.max(1,Math.ceil(320*w));
          for(let i=1;i<=m;i++)pts.push(spiral(i*w/m))
       }else if(t>=lift&&a<1){
          // This short join is inside the forming disk, never a visible knot.
          let p=pts[pts.length-1];
          for(let i=1;i<=16;i++){
             let h=i/16,z=h*(1-h)*(1-a)*46;
             pts.push([mix(p[0],base[0],h)+z*((1-h)*T[0]-h*f[0]),mix(p[1],base[1],h)+z*((1-h)*T[1]-h*f[1])])
          }
       }
    }else{
       let A=t>lift?base:orbit(t,cam,0),len=.636+.364*S(131.5,lift,t);
       for(let i=0;i<=114;i++){
          let v=len*(1-i/114),u=1-v;
          let x=-255*v*v*v-206*3*u*v*v-86*3*u*u*v*f[0];
          let y=130*v*v*v+22*3*u*v*v-86*3*u*u*v*f[1];
          pts.push([A[0]+x/cam.k,A[1]+y/cam.k])
       }
    }
    let count=Math.ceil(176*cam.p);
    for(let i=1;i<=count;i++)pts.push(flight(i*cam.p/count,cam,j));
    return pts
 }
// 双丝。A black writing stroke in a shell-silver margin and a brighter
// cinnabar stroke keep the original two protagonists visible on dark indigo.
// The pressure and broken glints are functions of distance along each line.
function wake(pts,j,t,limit=Infinity){
 let n=pts.length-1;if(n<1)return;
 let L=[0];
 for(let i=1;i<=n;i++)L[i]=L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
 if(L[n]<.08)return;
 let z=S(lift,lift+1.35,t),left=[],right=[],w=[],end=Math.min(n,limit);
 const run=pts.slice(0,end+1);
 for(let i=0;i<=end;i++){
    let [x,y]=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(n,i+1)];
    let [dx,dy]=unit(a,b),v=L[i]/L[n];
    let taper=S(0,Math.min(96,L[n]*.42),L[i]);
    let tip=j?(1-.67*S(7,0,L[n]-L[i])*S(lift,lift-.32,t)):1;
    let pressure=.42+.48*Math.abs(dx*.95-dy*.32)+.09*sin(x*.027+y*.045)+.038*cos(y*.115);
    let h=(.62+.38*S(0,.62,v))*(j?4.23:5.08)*(.51+.69*pressure)*taper*tip;
    w.push(h);left.push([x-dy*h*.41,y+dx*h*.41]);right.push([x+dy*h*.42,y-dx*h*.42])
 }
 let y0=pts[0][1];
 function lacquer(rgb){
    let g=c.createLinearGradient(0,y0+3,0,y0-(j?88:111)-60*z);
    for(let [k,a] of [[0,'8f'],[.26,'c0'],[.59,'f4'],[1,'ff']])g.addColorStop(k,rgb+a);
    return g
 }
 sizePath(run, j?'#f67a42':'#fff0ca',w.map(v=>v*2.91),.054);
 sizePath(run, j?'#ff9566':'#f6ecd1',w.map(v=>v*1.68),.11);
 if(j){
    sizePath(run,lacquer('#8d3028'),w.map(v=>v*1.15),.88);
    sizePath(run,lacquer('#ed5d45'),w);
    sizePath(left,lacquer('#ffc88a'),w.map(v=>v*.18),.68)
 }else{
    sizePath(run,lacquer('#f2e5cd'),w,.94);
    sizePath(run,lacquer('#111d28'),w.map(v=>v*.54),.99);
    sizePath(right,lacquer('#e9bd76'),w.map(v=>v*.18),.85)
 }
 if(!z||end<10||limit!==Infinity)return;
 let len=L[end];
 // A few grains travel the luminous edge, with a breathing deposition
 // of flecks at each turn. No animated noise is added to the stroke.
 for(let i=0;i<104;i++){
   let d=15+i*19.71+7*cos(i*8.155)+5*sin(t+i*.44);
   if(d>len)break;
   let a=0,b=end;
   while(b-a>1){let mid=(a+b)>>1;if(L[mid]<d)a=mid;else b=mid}
   let f=(d-L[a])/(L[b]-L[a]||1),[u,v]=unit(run[a],run[b]);
   let H=(5.78+5.1*cos(i*1.99))*sin(i*.331+1.12*j+.31*t);
   let x=mix(run[a][0],run[b][0],f)-v*H,y=mix(run[a][1],run[b][1],f)+u*H;
   let alpha=z*S(4,95,d)*(.46+.39*sin(i*2.88+2.55*t));
   alp(alpha,()=>dot(x,y,.55+.44*sin(i*4.32),j?'#ffb36e':'#fff4d2'))
 }
}

 function last(t){
    if(t<=128.6)return;
    c.save();
    
    sky(t,true,0,1);tiltRing(t);
    const follow=S(133.75,138.68,t);c.translate(61*follow,27*follow);
    let cam=camera(t),A=orbit(t,cam,0),B=orbit(t,cam,1);
    if(t>131.5)wake(trail(t,cam,0),0,t);
    let redTrack=t>launch?trail(t,cam,1):null;
    if(redTrack)wake(redTrack,1,t);
    paintDisk(...A,orbitalEarth,.061+(t-130)*.049,.88);
    if(redTrack&&t<133.62){
       // The opening sweep crosses the near side. Farther along the ellipse
       // the thread is behind the globe, so the two retain their depth order.
       c.save();c.beginPath();c.arc(A[0],A[1],A[2],0,TAU);c.clip();
       alp(1-S(132.92,133.62,t),()=>wake(redTrack,1,t,170));c.restore()
    }
    if(redTrack&&t<touch+.69){
       let [x,y]=redTrack[redTrack.length-1];
       let ink=S(launch,launch+.17,t)*(1-S(touch+.34,touch+.69,t));
       glow(x,y,13,'#ffd393',.24*ink);
       sparkle(x,y,4.1*ink,'#fff1c7',ink)
    }
    if(t>touch){
       let lit=S(touch+.22,lift,t);
       let fog=S(touch,touch+.5,t)*(1-S(lift-.38,lift,t));
       glow(B[0],B[1],B[2]*1.29,'#ffdd98',fog*.38);
       if(lit>0){glow(B[0],B[1],B[2]*2.4,'#f2bb55',lit*.21);paintDisk(B[0],B[1],B[2]*lit,moon,cam.p*.045,lit)}
    }
    c.restore()
 }
 function prepare(){
   if(!slate){
     twilight();worldPage();orbitalPage();brightMoon();
     earthShade=volume(false);moonShade=volume(true)
   }
 }
 function draw(t){
   prepare();
   c.save();
   if(t<120)first(t);else tint(t,()=>last(t));
   c.restore()
 }
 draw.prepare=prepare;draw.night=night;return draw
})();

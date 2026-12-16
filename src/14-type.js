// Moving type on a separate layer. Masks use the actual Song and Kai glyphs.
const motifLayer=createCanvas(W,H),motifInk=motifLayer.getContext('2d');
function layout(g,t){
 const b=g.b,whole=g.fx==='whole',final=b>139,cal=S(g.a,b,t);
 let start=g.a;
 let alpha=1-S(final?138.40:b-.212,final?139.91:b,t);
 const out=final?0:S(b-.223,b,t);
 return g.chars.map((letter,i)=>{
   let {ch,x,y,size,when,hero,angle}=letter;
   let q=S(when,when+(hero?.275:.196),t),u=1-q,k=g.fx;
   let entry=hero?1-Math.pow(1-clamp((t-when)/.347),3):q;
   let dx=0,dy=0;
   if(whole){dx=-100*(1-S(107.5,108.43,t));dy=102*(1-S(107.61,108.51,t))}
   else if(k==='near'&&i>=7){
     dx=(i-8)*(21-8*S(46,46.23,t)-9*S(46.41,46.68,t)-12*S(46.80,47.13,t))
   }else if(k==='split'&&hero){
    dx=(ch==='分'?-1:1)*16*S(96.38,96.96,t);
    dy=(ch==='分'?1:-1)*15*S(96.31,96.87,t)
   }else if(k==='look'&&ch==='回')angle=pi*.25*(1-S(when,when+.57,t));
   if(!final&&!whole){
    dx+=(x>640?-1:1)*(cal-.45)*(k==='time'?7:14);dy+=sin(cal*4.32)*3.6;
   }
   if(hero){
    dy+=(1-entry)*29-5*gauss(t-when-.292,.091);
    dx+=(x>640?1:-1)*(18*(1-entry)-9*out);
    if(k!=='look')angle+=(x>640?1:-1)*(.122*(1-entry)-.033*gauss(t-when-.28,.139))+.018*sin(4.2*cal+i);
    size*=1+.234*(1-entry)+.025*gauss(t-when-.36,.16)+.019*sin(cal*pi)-out*.059
   }else{
    dy+=9*u;dx+=5*u*sin(i*5.31);
   }
   x+=dx;y+=dy-12*out;
   let opacity=alpha*Math.pow(q,.46);
   return {ch,x,y,size,angle,when,q,hero,opacity}
 })
}
// Sparse pigment from the glyph itself settles along the reveal edge.
const grains=new Map();
function typeDust(ch,s,age,ink){
 if(age<0||age>.6)return;
 if(!grains.has(ch)){
   const glyph=createCanvas(110,110),q=glyph.getContext('2d');
   q.font='94px song';q.textAlign='center';q.fillText(ch,55,87);
   const data=q.getImageData(0,0,110,110).data;
   let dust=[],state=ch.charCodeAt(0)*31;
   let r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
   for(let j=0;j<1520&&dust.length<107;j++){
    let x=110*r()|0,y=110*r()|0;
    if(data[(y*110+x)*4+3]>50)dust.push([(x-55)/94,(y-55)/94,r(),r(),r()])
   }
   grains.set(ch,dust)
 }
 c.save();c.fillStyle=ink;
 for(let [x,y,m,n,b] of grains.get(ch)){
   let q=clamp((age-.12*b)/(.27+.21*n));
   if(q<=0||q>=1)continue;
   c.globalAlpha=.82*sin(pi*q);let f=(1-q)**2;
   c.fillRect(s*(x+f*(m-.48)*.43),s*(y+f*(.22+n*.77)),.7+b*1.65,1.45+1.63*n+f*4.72)
 }
 c.restore()
}
function inscription(a,mask,t,night,hue,fx){
 const {ch,x,y,size:s,angle:r,when,hero,q,opacity}=a;
 if(opacity<.001)return;
 let time=t-when;
 c.save();c.translate(x,y);c.rotate(r);
 c.textAlign='center';c.textBaseline='alphabetic';c.font=s+'px '+(hero?'song':'kaix');
 let y0=s*.339;
 if(mask){
   c.lineWidth=hero?8.1:6;c.strokeStyle=c.fillStyle='#111';
   c.strokeText(ch,0,y0);c.fillText(ch,0,y0);c.restore();return
 }
 c.globalAlpha*=opacity;
 let main=rgb('#282521','#fff8e7',night),low=rgb('#79402a','#f8dab0',night);
 let pal={
   seal:['#5d2032','#ac2926','#c46732','#fff5d5','#fdc479','#ffc7aa'],
   jade:['#143147','#286568','#487c65','#fffae5','#aeedff','#6ec9e7'],
   ochre:['#592e23','#986026','#c29036','#fffcef','#ffedbf','#f2c061']
 }[hue];
 if(hero){
   let gradient=c.createLinearGradient(-.39*s,-.57*s,.28*s,.59*s);
   let v=clamp((time-.04)/.74);
   gradient.addColorStop(0,rgb(pal[0],pal[3],night));
   gradient.addColorStop(.43+.23*v,rgb(pal[1],pal[4],night));
   gradient.addColorStop(1,rgb(pal[2],pal[5],night));
   c.fillStyle=gradient;
   if(!['oath','far'].includes(fx))typeDust(ch,s,time,gradient);
   let cut=1.68*q-.84;
   if(q<1&&fx!=='look'){
    c.beginPath();c.moveTo(-s,-s);c.lineTo(s,-s);c.lineTo(s,(cut-.209)*s);c.lineTo(-s,(cut+.209)*s);c.closePath();c.clip()
   }
   c.lineWidth=.88;c.strokeStyle=gradient;c.strokeText(ch,0,y0);
   c.fillText(ch,0,y0);
   if(time<.72){
    let dy=(-.71+1.56*fast(time,.032,.70))*s,gl=c.createLinearGradient(0,dy-s*.12,s*.069,dy+s*.12);
    gl.addColorStop(0,'#ffe39a00');gl.addColorStop(.5,'#fff0c784');gl.addColorStop(1,'#ffe39a00');c.fillStyle=gl;c.fillText(ch,0,y0)
   }
 }else{
   c.fillStyle=time<.2?low:main;
   c.fillText(ch,0,y0);c.lineWidth=.33;c.strokeStyle=c.fillStyle;c.strokeText(ch,0,y0)
 }
 c.restore()
}
function marks(g,letters,t,night){
 let [A,B]=letters.filter(a=>a.hero);
 if(!A)return;
 let {x,y,when,size}=A,k=g.fx;
 let onset=when-.13;
 let time=t-onset,fade=1-S(g.b>139?138.4:g.b-.255,g.b>139?139.91:g.b,t);
 if(time<=0||!fade)return;
 let live=S(0,.74,time),col=rgb(g.hue==='jade'?'#285b64':g.hue==='seal'?'#9b332b':'#95652a',g.hue==='jade'?'#a3dfed':'#ffe2aa',night);
 const gold=rgb('#ac7428','#f4de9d',night);
 function star(x,y,a,s=4){
  if(a<.001)return;
  alp(a,()=>{
   c.translate(x,y);c.rotate(.21*t);c.beginPath();
   for(let i=0;i<8;i++){let r=i%2?s*.218:s; c.lineTo(r*cos(i*pi/4),r*sin(i*pi/4))}
   c.closePath();c.fillStyle=col;c.fill();
   dot(0,0,1.06,night>.5?'#fffbd2':'#faf1cb')
  })
 }
 function sweep(arr,u=live,w=1.14,clr=col,al=.78,guide=true){
  let pts=V.route(arr);if(!pts.L||u<.001)return;
  let q=pts.trail(u);
  line(q,clr,w,al);
  if(guide)star(...q.at(-1),.98,4.5+2.2*sin(u*pi));
 }
 function arc(x,y,rx,ry,roll,phase,amount,progress,clr=gold,alpha=.83,guide=true){
   let pt=a=>[x+rx*cos(a)*cos(roll)-ry*sin(a)*sin(roll),y+ry*sin(a)*cos(roll)+rx*cos(a)*sin(roll)];
   sweep(samples(125,q=>pt(phase+q*amount)),progress,1.36,clr,alpha,guide);
 }
 let u1=S(.22,.87,time),u2=S(.34,1.21,time);
 c.save();c.globalAlpha*=fade*S(0,.17,time);c.lineCap=c.lineJoin='round';
 if(['orbit','luna','sun','parcel','shine'].includes(k)){
   const tilt=k==='luna'?-.84:k==='sun'?-.49:-.61;
   arc(x,y,87,34,tilt,-1.52+.71*time,5.68,live,col,.78);
   arc(x,y,92,39,tilt,1.45+.75*time,.86,live,gold,.71,false);
   let th=time*2.34-1,px=87*cos(th),py=34*sin(th);
   let a=x+px*cos(tilt)-py*sin(tilt),b=y+px*sin(tilt)+py*cos(tilt);
   glow(a,b,11,gold,.42);dot(a,b,2.6,gold);star(x-57,y+60,.84,4.2);
   if(k==='shine'||k==='luna'||k==='orbit')for(let j=0;j<6;j++){
    let m=j*1.047+time*.19;star(x+87*cos(m),y+80*sin(m),live*(.47+.45*sin(t*6+j*9)),2.2+3.6*(j%2))
   }
 }else if(k==='letter'){
   let bx=Math.max(...g.chars.map(a=>a.x))+39;
   let q=S(0,.82,t-g.a);
   let by=113+11*sin(g.a*3);
   sweep([[bx-18,by],[bx,by],[bx,by+26]],q,1.13,col,.65,false);
   dot(bx,by,2.13,col);
 }else if(k==='time'){
   let spin=.56*time-.75+1.1*live;
   arc(x,y,77,77,0,spin,TAU-.234,live,gold,.75);
   arc(x,y,82,82,0,spin+pi,.92,live,gold,.71,false);
   for(let j=0;j<36;j++){
    let angle=TAU*j/36+spin,a=S(j/40,j/40+.126,live),n=j%9===0?12:j%3===0?8:4;
    if(a>0)line([67,67+n*a].map(v=>[x+v*cos(angle),y+v*sin(angle)]),gold,j%3===0?1.9:1.25,a*.94)
   }
   star(x+77*cos(spin),y+77*sin(spin),live,5.7)
 }else if(k==='pool'){
  for(let j=0;j<3;j++){
    let u=fast(time,.12+.19*j,1.17+.205*j);
    arc(x,y+46,45+99*u,9+15*u,-.037,pi*.5-j,TAU-.19,S(0,.37,u),col,(1-u)*.99,false)
  }
 }else if(k==='near'){
   let dots=letters.slice(-3);
   for(let [i,o] of dots.entries()){
    alp(o.opacity,()=>{dot(o.x,o.y+27,(2.15+i*.953)*o.q,col);glow(o.x,o.y+27,8+3*i,col,.18)});
   }
   sweep([[x-102,y+59],[x+137,y+59]],live,1.02,col,.46,false)
 }else if(k==='brace'){
   let len=106*live;
   line([[x-len,y+58],[x+len,y+58]],col,2.03,.94);
   for(let s of [-1,1]){
    dot(x+s*len,y+58,3.57*live,col);arc(x+s*len,y+58,7,7,0,.1,TAU-.25,u1,gold,.74,false)
   }
 }else if(k==='silk'){
   for(let j of [0,1]){
    let yy=y+50+j*7;
    sweep(V.curve([x-118,yy-44],[x-15,yy+36,x+101,yy-71,x+190,yy-16]),j?u2:live,j?.91:1.23,j?gold:col,j?.65:.84,!j)
   }
 }else if(k==='leaf'){
   let q=V.route(V.curve([x-74,y+67],[x-7,y+72,x+85,y+18,x+177,y+23]));
   sweep(q.pts,live);
   for(let j=0;j<7;j++){
    let u=.18+.111*j,[a,b]=q.pos(u),p=S(.23+.085*j,.55+.085*j,time);
    if(live<u)continue;
    for(let s of [-1,1]){
     alp(.91,()=>{c.translate(a,b);c.rotate(-.17+s*(1.09-.92*p));c.fillStyle=col;c.beginPath();c.ellipse(8,0,7,2.4,0,0,TAU);c.fill()})
    }
   }
 }else if(k==='pact'){
   arc(x,y,74,60,-.69,-1.31+time*.67,TAU-.28,live,gold,.92);
   arc(B.x,B.y,71,57,.41,2.7-time*.73,-TAU+.32,u1,gold,.9);
   star((x+B.x)/2-14,y+60,u2,5.1)
 }else if(k==='peaks'){
   sweep([[475,223],[590,217],[668,220],[725,199],[763,220],[828,179],[853,195],[874,188],[917,222],[1014,227],[1102,213]],S(0,1.27,time),1.17,col,.75)
 }else if(k==='split'){
   let x0=(x+B.x)/2;
   sweep([[x0+48,148],[x0-27,271],[x0-76,352]],S(.13,.62,time),1.54,col,.87)
 }else if(k==='sew'){
   sweep(V.curve([x-116,y+52],[x-81,y+6,x+19,y+55,x+58,y+19],[x+139,y-63,x+192,y+52,x+253,y-37]),S(.08,.94,time),1.44,col,.9)
 }else if(k==='look'){
   sweep(V.curve([x+192,y+46],[x+79,y+123,x-141,y+28,x-52,y-66]),live,1.22,col,.69);
   star(x+167,y+65,u1,4)
 }else if(k==='whole'){
   c.save();c.setLineDash([1.74,6.2]);c.lineDashOffset=17*time;
   arc(592,357,186,186,0,pi/6,pi*1.51,S(108.1,108.96,t),col,.44,false);c.restore()
 }else if(k==='far'){
   let e=S(134.41,136.49,t);
   let ar=V.curve([B.x+31,B.y+23],[B.x+137,B.y+32,B.x+98,276,1048,187],[1034,145,1020,121,972,101]);
   let q=V.route(ar).trail(e);
   if(e>0){sizePath(q,gold,q.map((a,i)=>1.81-1.59*i/q.length),.82);star(...q.at(-1),1-S(136.2,137.4,t),3.7)}
 }else if(k==='road'){
   sweep(V.curve([1148,391],[1040,382,981,339,779,314]),u1,1.03,col,.78)
 }else if(k==='seeds'||k==='snow'){
   for(let j=0;j<10;j++){
    let a=j*2.4+t*.13;
    star(x+38+105*cos(a),y+55*sin(a),(.67+.32*cos(3.63*t+j))*live,2.76+2.5*(j%3===0))
   }
 }else if(k==='mark'){
   arc(x,y,68,67,-.25,-1.3+.5*time,4.9,live,col,.67);
   for(let j=0;j<4;j++){
    let a=j*1.57-.13;
    line([62,75].map(v=>[x+v*cos(a),y+v*sin(a)]),col,1.23,live)
   }
 }else if(k==='plain'){
   sweep([[x-94,y+45],[x+158,y+55]],live,1.09,col,.76)
 }else{
   let r=k==='oath'?47:62;
   arc(x,y,r,r*.68,-.73,-2.38+.53*time,4.78,live,col,.75);
   arc(B.x,B.y,r,r*.72,-.64,.77-.54*time,4.27,u1,gold,.77)
 }
 c.restore()
}
function lineNotes(t){
 if(t<46.40||t>47.72)return;
 let tt=handTime(t),ca=voyage.camera(tt),P=tr(station(ca),WX,BASE),p=duo.posX(tt,0);
 for(let [i,x] of [873,907,941].entries()){
   const u=S(x-4,x+14,p)*(1-S(46.91,47.0,t));
   const [a,b]=P(x,duo.Y(x,0)-11);
   if(a<-50||a>1280)continue;
   alp(u,()=>{
    c.translate(a,b);c.scale(ca[2],ca[2]);c.font='13.65px kaix';c.textAlign='center';c.fillStyle='#49372d';c.fillText('一点点'[i],0,-2);
    for(let j of [-1,1])line([[j*9.5,-5],[j*14.25,-5]],'#926947',.47,.75);
    dot(0,2.48,1.06,'#aa3529')
   })
 }
}
function typography(t){
 let night=clamp(S(30.93,31.25,t)*(1-S(38.46,39.20,t))+S(110,110.2,t)*(1-S(115.42,115.66,t))+S(129.5,129.75,t));
 const groups=scriptScore.filter(g=>t>=g.a&&t<g.b);
 if(!groups.length){lineNotes(t);return}
 let active=groups.map(g=>[g,layout(g,t)]);
 let main=c;c=motifInk;c.resetTransform();c.clearRect(0,0,W,H);c.save();c.scale(sc,sc);
 for(let [g,glyphs] of active)marks(g,glyphs,t,night);
 c.globalCompositeOperation='destination-out';c.lineJoin='round';
 for(let [g,glyphs] of active)for(let a of glyphs)inscription(a,true,t,night,g.hue,g.fx);
 c.restore();c=main;
 c.drawImage(motifLayer,0,0,1280,720);
 for(let [g,glyphs] of active){
  for(let a of glyphs){
    const shade=t>106&&celestial.night?celestial.night(t,a.x,a.y):night;
    if(a.hero&&a.opacity>.002)glow(a.x,a.y,a.size*.81,shade>.5?'#0b172b':'#fffae9',a.opacity*.193);
   inscription(a,false,t,shade,g.hue,g.fx)
  }
 }
 lineNotes(t)
}
function lyricQA(){
 const problems=new Set(),times=[];
 for(let i=0;i<4199;i++){
  let t=i/30;
  let active=scriptScore.filter(g=>t>=g.a&&t<g.b).flatMap(g=>layout(g,t)).filter(a=>a.opacity>.4);
  for(let [j,a] of active.entries()){
   let r=a.size*.45;
   if(a.x-r<95||a.y-r<95||a.x+r>1185||a.y+r>625)problems.add('edge '+a.ch+' '+a.when);
   for(let b of active.slice(j+1)){
    if(Math.max(abs(b.x-a.x),abs(b.y-a.y))<.416*(a.size+b.size))problems.add('near '+a.ch+b.ch+' '+a.when);
   }
  }
 }
 for(let g of scriptScore)times.push([g.a,g.b,g.chars.map(q=>q.ch).join('')]);
 console.log(JSON.stringify({count:times.length,problems:[...problems],times}))
}

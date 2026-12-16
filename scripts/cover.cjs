// GitHub cover. Run "node scripts/cover.cjs [output.svg] [src-directory]".
// Shares the four pressure paths and the coastlines with the feature film.
// No raster images, remote resources, fonts, JavaScript or CSS in the SVG.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const source = process.argv[3] || path.join(__dirname,'../src');
const output = process.argv[2] || path.join(__dirname,'../orbit.svg');
const read = file => fs.readFileSync(path.join(source,file),'utf8');
const {sin,cos,PI,round,hypot} = Math;
const rad = PI/180, turn = 2*PI;
let seed=98701;
const R=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const normal=()=>R()+R()+R()+R()-2;
const v=x=>round(x*100)/100, xy=(x,y)=>v(x)+' '+v(y);
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const poly=pts=>'M'+pts.map(([x,y])=>xy(x,y)).join('L');
const outputRows=[];
const add=s=>outputRows.push(s);
const star=(x,y,s,c='#ffe8b7')=>'<use xlink:href="#star" transform="translate('+xy(x,y)+') scale('+v(s)+')" fill="'+c+'"/>';
const dot=(x,y,r,c,a)=>'<circle cx="'+v(x)+'" cy="'+v(y)+'" r="'+v(r)+'" fill="'+c+'" opacity="'+v(a)+'"/>';
const spin=(u,t)=>'<animateTransform attributeName="transform" type="rotate" from="'+u+'" to="'+(u+360*Math.sign(t))+'" dur="'+Math.abs(t)+'s" repeatCount="indefinite"/>';
const pulse=(lo,hi,d,offset=0)=>'<animate attributeName="opacity" values="'+lo+';'+hi+';'+lo+'" dur="'+d+'s" begin="'+v(-offset)+'s" repeatCount="indefinite"/>';
function gradient(id,colors,dir=''){
  const kind=(dir.includes('x1=')?'linear':'radial')+'Gradient';
  add('<'+kind+' id="'+id+'" '+dir+'>'+colors.map(([p,c,a=1])=>'<stop offset="'+p+'%" stop-color="'+c+'" stop-opacity="'+a+'"/>').join('')+'</'+kind+'>');
}
add(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-labelledby="name desc">
<title id="name">勾指起誓 · 地月共舞</title>
<desc id="desc">朱线牵着月亮，墨线牵着地球。两颗星在银河中相伴绕行。绘制 6.3Astra Ultra</desc>
<defs>
<path id="star" d="M0 -1 Q.05 -.06 .72 0 Q.05 .06 0 1 Q-.05 .06 -.72 0 Q-.05 -.06 0 -1Z"/>
<filter id="wash" x="-20%" y="-50%" width="140%" height="200%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".006 .009" numOctaves="4" seed="23" result="wind"/>
 <feDisplacementMap in="SourceGraphic" in2="wind" scale="184" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="chalk" x="-1%" y="-1%" width="102%" height="102%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".08 .11" numOctaves="4" seed="53"/>
 <feColorMatrix values="0 0 0 0 1  0 0 0 0 .92  0 0 0 0 .72  2.6 0 0 0 -1.1"/>
</filter>
<clipPath id="disk"><circle r="137"/></clipPath>
<clipPath id="pearl"><circle r="43"/></clipPath>`);
gradient('sky',[[0,'#153353'],[60,'#0d2039'],[100,'#080f20']],'cx=".36" cy=".53" r=".72"');
for(const [id,c] of Object.entries({fog:'#467591',light:'#ffe6b9',cloud:'#c8dccf',night:'#0a172b',haze:'#72cdde',crater:'#bf8b52'}))
  gradient(id,[[0,c],[100,c,0]]);
gradient('sea',[[0,'#82beb9'],[44,'#468f9c'],[73,'#144979'],[100,'#15304f']],'cx=".67" cy=".19" r=".89"');
gradient('land',[[0,'#7dba99'],[30,'#93b791'],[52,'#e5c78c'],[67,'#76a585'],[93,'#c3a974']],'x1=".47" y1="0" x2=".58" y2="1"');
gradient('shadow',[[0,'#fff8bc',.25],[44,'#baf2f1',.03],[60,'#143854',.07],[76,'#061632',.7],[100,'#070f23',.97]],'cx=".77" cy=".15" r="1"');
gradient('rim',[[0,'#ebfffd',0],[84,'#9fe9e2',0],[95,'#64eaff',.21],[100,'#c1fcff',.68]]);
gradient('moon',[[0,'#fffcef'],[51,'#fff4cc'],[78,'#f9d59a'],[100,'#c79263']],'cx=".67" cy=".28" r=".8"');
gradient('halo',[[0,'#ffebaa',.5],[41,'#ffdc89',.23],[75,'#e0b281',.06],[100,'#eab26a',0]]);
gradient('title',[[0,'#ffdfbc'],[32,'#fff7e5'],[68,'#ffe8b9'],[100,'#f2c890']],'x1="0" y1="0" x2=".37" y2="1"');
gradient('accent',[[0,'#f49f78'],[30,'#ffaa81'],[62,'#f78465'],[100,'#f5a87b']],'x1="0" y1="0" x2=".37" y2="1"');
add('</defs><rect width="1280" height="720" fill="url(#sky)"/>');
function smear(x,y,s,h,ink,a,angle=0){
  return '<ellipse transform="translate('+xy(x,y)+') rotate('+v(angle)+')" rx="'+v(s)+'" ry="'+v(h)+'" fill="url(#'+ink+')" opacity="'+v(a)+'"/>';
}
// Mineral-blue pigment under the scattered gold flecks of the Milky Way.
const band=x=>589-.738*x+51*cos(.0076*x-.98);
add('<g filter="url(#wash)">');
for(let j=0;j<6;j++){
  for(let i=0;i<28;i++){
    let x=R()*1170-140,y=band(x)+normal()*[166,119,65,41,20,96][j];
    add(smear(x,y+[0,-21,8,-17,19,48][j],80+197*R(),[188,80,42,17,14,37][j]*(.46+R()),
      ['fog','cloud','light','light','night','fog'][j], [.41,.19,.23,.2,.56,.49][j]*R(),-37+normal()*13));
  }
}
add('</g>');
const glints=['#fbe2bb','#fdedc5','#b2c9ed','#8fbadb','#ffc488','#dae6de'];
// Subpixel stars sharing colour and brightness can share a single SVG path.
for(let j=0;j<42;j++){
  const r=.39+(j%7)**2*.023;
  let dots='';
  for(let i=0;i<(j%7<5?226:29);i++){
    let x=R()*1280,y=i%3?band(x)+normal()*143:R()*720;
    if(y<-2||y>722||(x>920&&R()<.75)) continue;
    dots+='M'+xy(x,y)+'h.01';
  }
  add('<path d="'+dots+'" stroke="'+glints[j%6]+'" stroke-width="'+v(r)+'" stroke-linecap="round" opacity="'+v(.24+.56*R())+'"/>');
}
// The graduated rings and three constellations come from the atlas shot.
add('<g transform="translate(274 161)" fill="none" stroke="#eac48b" stroke-width=".8" opacity=".29">');
for(const r of [248,431,438,706,713]){
  add('<circle r="'+r+'" opacity="'+(r<=438?.73:.55)+'"/>');
  if(r!==438&&r!==713)continue;
  let marks=seq(240,i=>{
    const a=turn*i/240,b=r+(i%6?4:12);
    return 'M'+xy(r*cos(a),r*sin(a))+'L'+xy(b*cos(a),b*sin(a));
  }).join('');
  add('<g>'+spin(0,r>700?-225:225)+'<path d="'+marks+'"/></g>');
}
add('<g opacity=".48">'+spin(0,225)+'<path d="'+seq(24,i=>{
  const a=turn*i/24;return 'M'+xy(248*cos(a),248*sin(a))+'L'+xy(706*cos(a),706*sin(a))
}).join('')+'"/></g></g>');
for(let pts of [
  [[55,184],[101,169],[127,134],[163,117],[204,80],[257,82],[247,120],[163,117]],
  [[112,387],[84,413],[117,443],[112,387]],[[687,633],[720,613],[757,594]]
]){
  add('<path d="'+poly(pts)+'" stroke="#f2ca82" stroke-width=".96" fill="none" opacity=".61"/>');
  for(let [x,y] of pts){
    add(dot(x,y,4,'#142438',1)+'<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="none" stroke="#f8c885"/>');
    add(dot(x,y,1.63,'#ffebc3',1)+smear(x,y,13,13,'light',.3));
  }
}
for(let i=0;i<83;i++){
  const x=R()*930+20,y=18+R()*684,r=1.5+R()**2*7.5;
  add('<g opacity=".8">'+pulse(v(.24+.3*R()),1,v(1.6+R()*4.8),i*1.39)+
     smear(x,y,r*2.6,r*2.6,'light',.22)+star(x,y,r,i%4?'#ffedcf':'#d1f9ff')+'</g>');
}

// All orbit strokes and the two bodies use the same projected ellipse.
// The disk groups are translated separately to preserve spherical silhouettes.
const cx=486,cy=359,tilt=-17,e=.56,T=16,angle=-14;
const planets=[{a:171,phase:angle+180},{a:337,phase:angle}];
function wake({a,phase},i){
  add('<g transform="translate('+xy(cx,cy)+') rotate('+tilt+') scale(1 '+e+')"><g transform="rotate('+phase+')">'+spin(phase,-T));
  let ribbon=f=>{
    let l=[],r=[];
    for(let j=0;j<=142;j++){
      const u=j/142,b=u*(i?4.4:4.99),s=cos(b),d=sin(b);
      const w=f*(1-u)**.66*(1+.09*sin(7*b)+.028*sin(b*31));
      l.push([(a+w)*s,(a+w)*d]);r.push([(a-w)*s,(a-w)*d]);
    }
    return poly([...l,...r.reverse()])+'Z';
  };
  const colors=i?[[10,'#ffad61',.09],[5.4,'#eb533c',.45],[3.65,'#f96855',1],[1.8,'#ff9366',1]]:
     [[10,'#ffffda',.084],[5.2,'#fff0cd',.95],[3.2,'#06131f',1]];
  for(let [w,c,a] of colors)add('<path fill="'+c+'" d="'+ribbon(w)+'" opacity="'+a+'"/>');
  for(let j=0;j<87;j++){
    const u=R(),b=(i?4.37:4.93)*u,r=a+normal()*13;
    add(dot(r*cos(b),r*sin(b),.62+R()*1.12,i?'#ffb96c':'#f9edc5',(.96-.65*u)*R()));
  }
  add('</g></g>');
}
planets.forEach(wake);
function place({a,phase}){
  const values=seq(241,j=>{
    const w=phase*rad-turn*j/240,x=a*cos(w),y=a*e*sin(w);
    return xy(cx+x*cos(tilt*rad)-y*sin(tilt*rad),cy+x*sin(tilt*rad)+y*cos(tilt*rad));
  });
  add('<g transform="translate('+values[0]+')"><animateTransform attributeName="transform" type="translate" dur="'+T+'s" repeatCount="indefinite" values="'+values.join(';')+'"/>');
}
// Project the procedural Earth template onto a tilted hemisphere. Keep its
// coastlines editable in 06-space.js, including the little islands and lakes.
function atlas(){
  const raw=read('06-space.js').split('function mapLands(g)')[1];
  if(!raw)throw Error('Missing mapLands in 06-space.js');
  const [coast,lakes]=raw.split('lake=true;');
  const parse=s=>Array.from(s.matchAll(/'(-?[\d., -]+)'/g),m=>m[1]).filter(p=>p.includes(',')&&p.includes(' '));
  function outline(s){
    let pts=s.split(' ').map(pair=>{
      const [lon,lat]=pair.split(',').map(Number);
      const d=(lon-91)*rad,b=lat*rad,h=.365;
      const x=cos(b)*sin(d),y=-cos(h)*sin(b)+sin(h)*cos(b)*cos(d),z=sin(h)*sin(b)+cos(h)*cos(b)*cos(d);
      const k=z<0?137/hypot(x,y):137;
      return [k*x,k*y];
    });
    let points=[];
    for(let i=0;i<pts.length;i++){
      let [x,y]=pts[i],[X,Y]=pts[(i+1)%pts.length],l=hypot(X-x,Y-y);
      for(let j=0;j<Math.ceil(l/1.2);j++){
        const u=j/Math.ceil(l/1.2);
        points.push([x+u*(X-x)+normal()*.66,y+u*(Y-y)+normal()*.66]);
      }
    }
    return poly(points)+'Z';
  }
  const d=parse(coast).filter(s=>parseInt(s,10)>-25).map(outline).join('');
  const inland=parse(lakes.split('land(p);')[0]).map(outline).join('');
  if(!d||!inland)throw Error('No landmass or lakes found in 06-space.js');
  add('<defs><path id="coasts" d="'+d+'"/><clipPath id="isles"><use xlink:href="#coasts"/></clipPath></defs>');
  add('<g><animateTransform attributeName="transform" type="rotate" dur="32s" values="-9;9;-9" calcMode="spline" keyTimes="0;.5;1" keySplines=".4 0 .6 1;.4 0 .6 1" repeatCount="indefinite"/>');
  add('<use xlink:href="#coasts" stroke="#b9f0d6" opacity=".32" stroke-width="5" fill="none"/>');
  add('<use xlink:href="#coasts" fill="url(#land)" stroke="#e5ebbd" stroke-width="1.3"/>');
  add('<g clip-path="url(#isles)">');
  for(let j=0;j<148;j++){
    const s=R()*31+7;
    add(smear(R()*268-134,R()*238-119,s,s*(.16+R()*.77),['light','night','fog','cloud'][j%4],.085+R()*.31,normal()*31));
  }
  add('<rect x="-137" y="-137" width="274" height="274" fill="white" filter="url(#chalk)" opacity=".29"/></g>');
  add('<path d="'+inland+'" fill="#31647c"/></g>');
}
place(planets[0]);
add(smear(0,0,222,222,'haze',.63));
add('<g clip-path="url(#disk)"><circle r="137" fill="url(#sea)"/>');
atlas();
add('<g>'+spin(0,82));
for(let j=0;j<18;j++){
  const x=normal()*109,y=normal()*109,r=2+R()*17;
  for(let i=0;i<9;i++){
    const a=(i-3)*.44,u=r*(1.3-.18*i*.4);
    add(smear(x+u*cos(a),y+.69*u*sin(a),r*(1.36+R()),r*(.22+.19*R()),'cloud',.06+.29*R(),a/rad+94));
  }
}
add('</g><circle r="137" fill="url(#shadow)"/><circle r="137" fill="url(#rim)"/></g>');
add('<circle r="137" fill="none" stroke="#cdfff3" stroke-width="1.2" opacity=".6"/>');
add('<path d="M-97 -97A137 137 0 0 1 137 0" fill="none" stroke="#f4fff1" stroke-width="1.3"/>');
add(star(63,-121.8,12)+smear(63,-122,41,41,'light',.74)+smear(63,-122,74,6,'light',.85,3));
add('</g>');
place(planets[1]);
add('<g opacity=".95">'+pulse(.78,1,4)+smear(0,0,129,129,'halo',1)+smear(0,0,66,66,'light',1)+'</g>');
add('<circle r="43" fill="url(#moon)" stroke="#ffe8ad" stroke-width="1.2"/><g clip-path="url(#pearl)"><g>'+spin(0,-88));
for(let [x,y,r] of [[-25,-6,16],[-18,-21,9],[9,-15,12],[19,-4,7],[-1,14,8],[7,18,9],[-33,20,6]]){
  for(let j=0;j<8;j++)add(smear(x+normal()*r*.56,y+normal()*r*.56,r*(R()+.43),r*(R()+.16),'crater',.13+R()*.12,180*R()));
}
for(let j=0;j<72;j++){
  const x=R()*80-40,y=R()*80-40,r=.57+R()**3*2.8;
  add(dot(x,y,r,'#9b663b',.17)+dot(x-.3,y+.5,r*.83,'#fff7ce',.52));
}
add('</g><rect x="-43" y="-43" width="86" height="86" fill="white" filter="url(#chalk)" opacity=".48"/></g></g>');

// Reuse the four handwritten paths. Reflow them vertically and build a
// closed ribbon following the original pressure, without a font dependency.
const letters=Array.from(read('03-title.js').matchAll(/\.\.\.move\(-?\d+,-?\d+,\[([\s\S]+?)\]\)/g),m=>
  Array.from(m[1].matchAll(/\[([\d., -]+)\]/g),q=>q[1].split(',').map(Number)));
if(letters.length!==4)throw Error('Expected four pressure paths in 03-title.js');
function brush(nodes){
  let spine=[];
  for(let i=0;i<nodes.length-1;i++){
    const a=nodes[Math.max(i-1,0)],b=nodes[i],d=nodes[i+1],e=nodes[Math.min(nodes.length-1,i+2)];
    for(let j=0;j<6;j++){
      const u=j/6,f=1-u,t=u*u*(3-2*u);
      spine.push([0,1,2].map(k=>b[k]*(1-t)+d[k]*t+.29*(f*f*u*(d[k]-a[k])-f*u*u*(e[k]-b[k]))));
    }
  }
  spine.push(nodes.at(-1));
  let left=[],right=[];
  for(let i=0;i<spine.length;i++){
    let [x,y,w]=spine[i],[a,b]=spine[Math.max(i-1,0)],[u,z]=spine[Math.min(spine.length-1,i+1)];
    const dx=u-a,dy=z-b,k=(.45+.56*w)/Math.max(.001,hypot(dx,dy));
    left.push([x+k*dy,y-k*dx]);right.push([x-k*dy,y+k*dx]);
  }
  return poly([...left,...right.reverse()])+'Z';
}
const tx=1080;
add('<g transform="translate('+tx+' 360)">');
for(let i=0;i<4;i++){
  // Trim the horizontal ligatures at the end of each vertical character.
  const nodes=letters[i].slice(0,[-2,-2,-4,undefined][i]);
  const center=[75,89,92,96][i];
  const f=i===2?.49:.53;
  add('<g transform="translate(0 '+((i-1.5)*122)+') scale('+f+') translate(-'+center+' -94)">');
  add('<path d="'+brush(nodes)+'" fill="url(#'+(i<2?'accent':'title')+')"/>');
  add('</g>');
}
for(const flip of [1,-1]){
  add('<g transform="scale(1 '+flip+')"><path d="M0 248v18m0 25v20" stroke="#e6cda6" opacity=".49"/>');
  add('<g>'+pulse(.62,1,4)+star(0,278,9)+smear(0,278,22,22,'light',.33)+'</g></g>');
}
add('</g></svg>');
fs.writeFileSync(output,outputRows.join('\n')+'\n','utf8');
console.log('Created '+path.basename(output)+' ('+fs.statSync(output).size+' bytes)');

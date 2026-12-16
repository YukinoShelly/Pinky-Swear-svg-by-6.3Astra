// Build the SVG and its offline transport from the same numbered scenes.
// Keep shared motion editable in src/. Only material and compositing differ.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8').replace(/^\uFEFF/,'');
const write=(f,s)=>fs.writeFileSync(path.join(dir,f),s);
const src=n=>read('src/'+fs.readdirSync(path.join(dir,'src')).find(f=>f.startsWith(String(n).padStart(2,'0')+'-')));
const vector=n=>read('vector/'+n+'.js');
function piece(s,a,b){
 let i=s.indexOf(a),j=b?s.indexOf(b,i+1):s.length;
 if(i<0||j<0)throw Error('找不到场景边界 '+a+' → '+b);
 return s.slice(i,j)
}
function span(s,a,b,v=''){return s.replace(piece(s,a,b),()=>v+'\n')}
let common=piece(src(0),'let seed=3912;');
common=span(common,'function rgb(','function alp(',`function rgb(a,b,t){
 const lo=parseInt(a.slice(1),16),hi=parseInt(b.slice(1),16);
 return '#'+[16,8,0].map(s=>Math.round(mix(lo>>s&255,hi>>s&255,clamp(t))).toString(16).padStart(2,'0')).join('')
}`);
const core=piece(src(1),'function wrist(');
let day=span(src(4),'// One periodic multi-scale pigment map','function dayPhase',`const disc=plate('sunWash',324,324);
 return {tracks,sky,pools,poolLip,sunPaper:()=>disc};
})();`);
day=span(day,'const dayWash=','function riverSkiff','const dayWash=svgDayWash;');
day=span(day,'const skiffMist=','function riverVerse','const skiffMist=svgSkiffMist;');
day=span(day,'let flat=createCanvas','return flat','c=save;const flat=img;')
 .replace("img=createCanvas(2750,627),save=c;c=img.getContext('2d')","img=new Plot(2750,627),save=c;c=img")
 .replace('(hi-lo)*.29','(hi-lo)*.041').replace('(hi-lo)*1.08','(hi-lo)*.056').replace('(hi-lo)*.115*wood','(hi-lo)*.031*wood')
 .replace('i<6;i++)brush','i<3;i++)brush');
let way=span(src(5),'const snowFront=','const crossingWater=','const snowFront=svgSnowFront;')
 .replace('im=createCanvas(','im=new Plot(').replace("c=im.getContext('2d')","c=im")
 .replace('k<267;k++','k<39;k++').replace('j<345;j++','j<42;j++').replace('k<trees;k++','k<trees*.46;k++')
 .replace('k<23;k++','k<8;k++').replace('j<28;j++','j<20;j++');
let space=span(src(6),'function ground(','function atlasStars(',`let drifting,orbitalEarth;`);
space=span(space,'function pigmentRidge(','function sparkle(');
space=span(space,'function tint(','function paintDisk(',vector('sky'));
space=span(space,'if(img===earth&&r<821)','\n    c.restore()\n }\nfunction first');
space=span(space,'function prepare(){\n   if(!slate)','function draw(t){');
let type=piece(src(14),'function layout(','function lyricQA(');
type=span(type,'const glyph=createCanvas','grains.set(ch,dust)',`let dust=[],seed=ch.charCodeAt(0)*31;
   const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   for(let j=0;j<61;j++)dust.push([(r()-.5)*.84,(r()-.5)*.77,r(),r(),r()]);`);
type=span(type,'let main=c;c=motifInk','for(let [g,glyphs] of active){',`const uid='cutLetters';
 c.data+='<g mask="url(#'+uid+')">';
 for(let [g,glyphs] of active)marks(g,glyphs,t,night);
 c.data+='</g>';
 const saved=c.data;c.data='';
 for(let [g,glyphs] of active)for(let a of glyphs)inscription(a,true,t,night,g.hue,g.fx);
 c.defs+='<mask id="'+uid+'" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="720"><rect width="1280" height="720" fill="white"/>'+c.data+'</mask>';
 c.data=saved;`);
// Coarser grain for a live SVG. Path control points, measure, lyric positions
// and camera poses are always taken from the motion score at the target frame.
const base=`const W=1280,H=720,sc=1,pi=Math.PI,TAU=2*pi,{sin,cos,exp,pow,sqrt,abs}=Math;`;
const painting=src(16).replace('function hill(','function drawHill(').replace('function bank(','function drawBank(')
 .replace('function bridge(','function drawBridge(').replace('function spray(','function drawSpray(')
 .replace('function landscape(',()=>vector('cache')+'\n function landscape(');
const scenes=[base,vector('plot'),common,core,src(2),src(3),vector('day'),day,way,space,src(7),src(8),src(9),
 piece(src(11),'const Atlas=','function study(').replace('if(poster)paintKeepsake(P,1);',''),
 src(12),src(13),type,src(15),painting,src(17)].join('\n\n').replaceAll('c.drawImage(','c.place(');
if(/getContext|createCanvas|getImageData|createImageData|drawImage|toDataURL|foreignObject/.test(scenes))throw Error('位图调用未移除');
const universe=new Function(vector('plates')+';return universePlates()')();
const shared=`<defs id="plates">
<filter id="cloudEdge" filterUnits="userSpaceOnUse" x="-42" y="-42" width="1364" height="804" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="8"/></filter>
<radialGradient id="paperWash" cx=".45" cy=".29" r=".84"><stop stop-color="#fbf7ec"/><stop offset=".74" stop-color="#f9f4e8"/><stop offset="1" stop-color="#f2ecdf"/></radialGradient>
<g id="blankPaper"><rect width="1280" height="720" fill="url(#paperWash)"/></g>
<linearGradient id="cinnabar" x2=".22" y2="1"><stop stop-color="#ffcd8c"/><stop offset=".42" stop-color="#f79c65"/><stop offset=".8" stop-color="#d95134"/><stop offset="1" stop-color="#af3325"/></linearGradient>
<g id="sunWash"><rect width="324" height="324" fill="url(#cinnabar)"/></g>
${universe}</defs><defs id="frame-defs"/><g id="drawing" stroke-linecap="round" stroke-linejoin="round"/>`;
const cover=piece(read('orbit.svg'),'<defs>','</svg>');
const js=`(function(){'use strict';\n${scenes}\n${vector('play')}\n})();`;
new Function(js);
const attrs='xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid meet"';
write('animation.svg',`<?xml version="1.0" encoding="UTF-8"?>
<svg ${attrs} width="100%" height="100%" tabindex="0" role="img" aria-labelledby="filmTitle filmDesc">
<title id="filmTitle">勾指起誓 · 星海</title>
<desc id="filmDesc">词曲 ilem，演唱 hanser，绘制 6.3Astra Ultra。单独打开自动播放，点击暂停，L 切换歌词，End 跳到星河。图像模式播放地月预告。</desc>
<g id="fallback">${cover}</g>
${shared}
<script><![CDATA[
${js.replaceAll(']]>',']]]]><![CDATA[>')}
]]></script></svg>\n`);
// Inline the SVG graph in the player too, so file: users need no web server.
const template=read('web/player.html');
if(template.split('/*__SCENES__*/').length!==2)throw Error('播放器需要一个场景入口');
const html=template.replace('/*__SCENES__*/',()=>`const surface=document.createElementNS('http://www.w3.org/2000/svg','svg');
surface.setAttribute('viewBox','0 0 1280 720');
surface.innerHTML=${JSON.stringify(shared)};
document.getElementById('stage').append(surface);
${scenes}
return {surface,warm(){celestial.prepare()},paint(time,lyrics){proof(time);if(lyrics)typography(time);c.finish()}}
`);
write('index.html',html);
console.log('已生成 animation.svg 与 SVG 播放器 index.html');

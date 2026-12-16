// A portable graph/transport check. No browser or graphics packages required.
// Check the actual standalone file, including its view-fragment controls.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const film=read('animation.svg'),cover=read('orbit.svg'),html=read('index.html');
for(const doc of [film,cover]){
 assert.match(doc,/viewBox="0 0 1280 720"/);
 assert.doesNotMatch(doc,/<(?:foreignObject|canvas|image|video|audio)\b|data:image|\bfetch\(|XMLHttpRequest|<iframe\b/i);
 for(const [,href] of doc.matchAll(/(?:xlink:)?href="([^"]+)"/g))assert.ok(href.startsWith('#'),href)
}
assert.doesNotMatch(cover,/<script\b|\bonload=/i);
assert.match(cover,/<animate(?:Transform|Motion)?\b/);
assert.ok(film.includes(cover.slice(cover.indexOf('<defs>'),cover.lastIndexOf('</svg>'))));
assert.match(html,/id="stage"/);
assert.doesNotMatch(html,/\bcreateCanvas\(|<canvas\b/);

class Node{
 constructor(){this.children=[];this.innerHTML='';this.attrs=new Map()}
 setAttribute(k,v){this.attrs.set(k,String(v))}
 removeAttribute(k){this.attrs.delete(k)}
 get firstChild(){return this.children[0]}
 insertBefore(e,old){
   if(old===e)return;
   e.remove();let i=old?this.children.indexOf(old):this.children.length;assert.ok(i>=0);
   e.parent=this;this.children.splice(i,0,e)
 }
 append(e){this.insertBefore(e,null)}
 remove(){if(this.parent){let a=this.parent.children;a.splice(a.indexOf(this),1);this.parent=null}}
 addEventListener(){}
}
const nodes=new Map(),document={
 documentElement:new Node(),
 createElementNS:()=>new Node(),
 getElementById(id){if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)}
};
let win={};
const code=film.match(/<script><!\[CDATA\[([\s\S]*?)\]\]><\/script>/)[1];
new Function('window','document','location','requestAnimationFrame','cancelAnimationFrame','addEventListener',code)
 (win,document,{hash:'#pause=1'},()=>0,()=>{},()=>{});
const api=win.inkVow,root=document.getElementById('drawing');
assert.ok(Math.abs(api.duration-4199/30)<1e-7);
function seek(t){
 api.seek(t);
 const txt=root.children.map(e=>e.innerHTML||e.firstChild?.attrs.get('href')).join('');
 const frameDefs=document.getElementById('frame-defs').innerHTML;
 assert.ok(txt.length>10,'空帧 '+t);
 assert.doesNotMatch(txt+frameDefs,/NaN|Infinity|undefined/);
 assert.equal(+document.documentElement.attrs.get('data-frame'),Math.min(4198,Math.round(t*30)));
 return txt
}
const times=[0,4.6,9,12.6,14,18.8,20.14,21.80,23.66,24.4,25.13,27.5,30.1,31.5,35.25,38.6,40,42.3,45,50,57,58.7,64,66,67.2,68.7,72,81,85,91,96,101,105,108.66,110.23,111.8,115.4,118,121,126.1,128.6,129.55,130.5,132.6,135.6,137.5,139.96];
for(let t of times)seek(t);
for(let t of [132.6,133,134.5,136,138.4]){
 const frame=seek(t);
 for(const name of ['spaceSky','spaceEarth','spaceMoon','earthLight','moonLight'])assert.ok(frame.includes('#'+name),t+' '+name);
 assert.doesNotMatch(frame,/#plate[0-9]+[a-z]?["\s]|#sunWash/);
}
const end=seek(136.5);
assert.match(end,/>牵<\/text>/);
api.lyrics(false);assert.doesNotMatch(seek(136.5),/<text\b/);
api.lyrics(true);seek(24.4);assert.equal(seek(136.5),end);
console.log('SVG 已通过 '+times.length+' 处抽帧、地月图层、歌词开关与往返定位检查。');

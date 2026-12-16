// SVG scene graph. Coordinates live on the 1280 × 720 sheet. The pen, projection,
// paths and text score are shared with src/. Every drawing command emits vector
// geometry. A cached plate stays in the document while the camera pans over it.
const ns='http://www.w3.org/2000/svg';
const byId=id=>document.getElementById(id);
const num=x=>Math.round(100*x)/100, precise=x=>Math.round(100000*x)/100000;
const pt=(x,y)=>num(x)+' '+num(y), I=[1,0,0,1,0,0];
const attr=m=>m===I?'':' transform="matrix('+m.map(precise).join(' ')+')"';
const alphaAttr=a=>a>=.999?'':' opacity="'+(Math.round(1000*Math.max(0,a))/1000)+'"';
const safe=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const make=(tag,id)=>{const e=document.createElementNS(ns,tag);if(id)e.id=id;return e};
let serial=0;
const rootSheet=byId('drawing'), staticDefs=byId('plates'), frameDefs=byId('frame-defs');
class Pigment{
 constructor(kind,geometry){this.kind=kind;this.geometry=geometry;this.stops=''}
 addColorStop(f,col){
   const has=col[0]==='#'&&col.length===9;
   this.stops+='<stop offset="'+precise(f)+'" stop-color="'+(has?col.slice(0,7):col)+'"'+(has?' stop-opacity="'+precise(parseInt(col.slice(7),16)/255)+'"':'')+'/>'
 }
}
const frameCache=new Map();
function present(brush){
 const valid=new Set();
 let count=0;
 // Split the stream at expensive backgrounds. Keep those DOM nodes alive
 // across frames; use fragments for the frequently changing foreground.
 for(const chunk of brush.parts){
   let key=typeof chunk==='string'?'chunk'+count++:chunk.id;
   while(valid.has(key))key+='_';
   let e=frameCache.get(key);
   if(!e){
     e=make('g');frameCache.set(key,e);
     if(typeof chunk!=='string'){
       const child=make('use');child.setAttribute('href','#'+chunk.id);e.append(child)
     }
   }
   if(typeof chunk==='string')e.innerHTML=chunk;
   else{
     e.setAttribute('transform','matrix('+chunk.m.map(precise).join(' ')+')');
     e.setAttribute('opacity',precise(chunk.a));
     if(chunk.clip)e.setAttribute('clip-path','url(#'+chunk.clip+')');else e.removeAttribute('clip-path')
   }
   let old=rootSheet.children[valid.size];
   if(old!==e)rootSheet.insertBefore(e,old||null);
   valid.add(key)
 }
 for(const [key,node] of frameCache)if(!valid.has(key)){node.remove();frameCache.delete(key)}
}
class Plot{
 constructor(w=1280,h=720,main=false){
   this.width=w;this.height=h;this.main=main;this.id='plate'+(++serial);
   this.reset()
 }
 reset(){
   this.data='';this.defs='';this.parts=[];this.local=new Map();this.serial=0;
   this.s={m:I,a:1,fill:'#000',stroke:'#000',w:1,cap:'round',join:'round',dash:'',offset:0,clip:'',font:'16px song',align:'start',base:'alphabetic'};
   this.stack=[];this.beginPath()
 }
 get globalAlpha(){return this.s.a}set globalAlpha(x){this.s.a=Math.min(1,Math.max(0,x))}
 get fillStyle(){return this.s.fill}set fillStyle(v){this.s.fill=v}
 get strokeStyle(){return this.s.stroke}set strokeStyle(v){this.s.stroke=v}
 get lineWidth(){return this.s.w}set lineWidth(v){this.s.w=v}
 get lineJoin(){return this.s.join}set lineJoin(v){this.s.join=v}
 get lineCap(){return this.s.cap}set lineCap(v){this.s.cap=v}
 get font(){return this.s.font}set font(v){this.s.font=v}
 get textAlign(){return this.s.align}set textAlign(v){this.s.align=v}
 get textBaseline(){return this.s.base}set textBaseline(v){this.s.base=v}
 set lineDashOffset(v){this.s.offset=v}
 setLineDash(d){this.s.dash=d.join(' ')}
 save(){this.stack.push({...this.s})}
 restore(){if(!this.stack.length)throw Error('Unbalanced group');this.s=this.stack.pop()}
 transform(i,j,k,l,x,y){
   let [a,b,c,d,e,f]=this.s.m;
   this.s.m=[a*i+c*j,b*i+d*j,a*k+c*l,b*k+d*l,a*x+c*y+e,b*x+d*y+f]
 }
 translate(x,y){this.transform(1,0,0,1,x,y)}
 scale(x,y){this.transform(x,0,0,y,0,0)}
 rotate(t){let u=Math.cos(t),v=Math.sin(t);this.transform(u,v,-v,u,0,0)}
 resetTransform(){this.s.m=I}
 beginPath(){this.d='';this.l=Infinity;this.t=Infinity;this.r=-Infinity;this.b=-Infinity;this.flat=false}
 bbox(x,y){
   if(x<this.l)this.l=x;if(x>this.r)this.r=x;
   if(y<this.t)this.t=y;if(y>this.b)this.b=y
 }
 visible(pad=5){
   let [a,b,c,d,e,f]=this.s.m,X=(this.l+this.r)/2,Y=(this.t+this.b)/2;
   let u=(this.r-this.l)/2+pad,v=(this.b-this.t)/2+pad;
   return Math.abs(a*X+c*Y+e-this.width*.5)<=this.width*.5+Math.abs(a)*u+Math.abs(c)*v&&
          Math.abs(b*X+d*Y+f-this.height*.5)<=this.height*.5+Math.abs(b)*u+Math.abs(d)*v
 }
 moveTo(x,y){this.d+='M'+pt(x,y);this.bbox(x,y);this.flat=true;this.X=x;this.Y=y;this.cut=0}
 lineTo(x,y){
   if(!this.d)return this.moveTo(x,y);
   this.bbox(x,y);
   // Only remove an interior point if it projects onto the segment and is
   // less than 0.12 design units away. The endpoint under the nib is exact.
   if(this.flat&&this.cut){
     const a=x-this.x0,b=y-this.y0,dx=this.X-this.x0,dy=this.Y-this.y0;
     const area=a*dy-b*dx;
     if((a-dx)*dx+(b-dy)*dy>=0&&area*area<.0144*(a*a+b*b)&&a*a+b*b<360){
       this.d=this.d.slice(0,this.cut)+'L'+pt(x,y);this.X=x;this.Y=y;return
     }
   }
   this.cut=this.flat?this.d.length:0;this.flat=true;this.x0=this.X;this.y0=this.Y;
   this.X=x;this.Y=y;this.d+='L'+pt(x,y)
 }
 quadraticCurveTo(x,y,a,b){this.flat=false;this.d+='Q'+pt(x,y)+' '+pt(a,b);this.bbox(x,y);this.bbox(a,b)}
 bezierCurveTo(x,y,a,b,k,l){this.flat=false;this.d+='C'+pt(x,y)+' '+pt(a,b)+' '+pt(k,l);this.bbox(x,y);this.bbox(a,b);this.bbox(k,l)}
 closePath(){this.flat=false;this.d+='Z'}
 rect(x,y,w,h){this.flat=false;this.d+='M'+pt(x,y)+'h'+num(w)+'v'+num(h)+'h'+num(-w)+'Z';this.bbox(x,y);this.bbox(x+w,y+h)}
 roundRect(x,y,w,h,r){
   this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);
   this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
   this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);
   this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath()
 }
 arc(x,y,r,a,b,back){this.ellipse(x,y,r,r,0,a,b,back)}
 ellipse(x,y,w,h,theta,a,b,back=false){
   if(!(w>0&&h>0))return;this.flat=false;
   const M=Math.max(w,h);this.bbox(x-M,y-M);this.bbox(x+M,y+M);
   let turn=2*Math.PI,t=b-a;
   if(back)t=t<=-turn?-turn:t>0?t%turn-turn:t;
   else t=t>=turn?turn:t<0?turn+t%turn:t;
   const co=Math.cos(theta),si=Math.sin(theta);
   const p=u=>pt(x+w*Math.cos(u)*co-h*Math.sin(u)*si,y+w*Math.cos(u)*si+h*Math.sin(u)*co);
   const A='A'+pt(w,h)+' '+num(theta*180/Math.PI)+' 0 '+(back?0:1)+' ';
   this.d+=(this.d?'L':'M')+p(a)+A+p(a+t*.5)+A+p(a+t)
 }
 createLinearGradient(x,y,X,Y){
   return new Pigment('linearGradient','x1="'+num(x)+'" y1="'+num(y)+'" x2="'+num(X)+'" y2="'+num(Y)+'"')
 }
 createRadialGradient(x,y,r,X,Y,R){
   return new Pigment('radialGradient','fx="'+num(x)+'" fy="'+num(y)+'" fr="'+num(r)+'" cx="'+num(X)+'" cy="'+num(Y)+'" r="'+num(R)+'"')
 }
 color(g){
   if(typeof g==='string')return g;
   const key=g.kind+g.geometry+g.stops;
   if(this.local.has(key))return this.local.get(key);
   const id=this.id+'g'+ ++this.serial, ref='url(#'+id+')';
   this.defs+='<'+g.kind+' id="'+id+'" gradientUnits="userSpaceOnUse" '+g.geometry+'>'+g.stops+'</'+g.kind+'>';
   this.local.set(key,ref);return ref
 }
 emit(s){
   for(const id of this.s.clip.split(' '))if(id)s='<g clip-path="url(#'+id+')">'+s+'</g>';
   this.data+=s
 }
 style(stroke){
   const s=this.s;
   let p=attr(s.m)+alphaAttr(s.a);
   if(stroke)return p+' fill="none" stroke="'+this.color(s.stroke)+'" stroke-width="'+Math.max(.001,precise(s.w))+'"'+
     (s.cap==='round'?'':' stroke-linecap="'+s.cap+'"')+(s.join==='round'?'':' stroke-linejoin="'+s.join+'"')+
     (s.dash?' stroke-dasharray="'+s.dash+'" stroke-dashoffset="'+num(s.offset)+'"':'');
   return p+' fill="'+this.color(s.fill)+'"'
 }
 trace(stroke){
   if(!this.d||this.s.a<.004||!this.visible(stroke?this.s.w+2:1))return;
   this.emit('<path d="'+this.d+'"'+this.style(stroke)+'/>' )
 }
 fill(){this.trace(false)}
 stroke(){this.trace(true)}
 fillRect(x,y,w,h){
   if(w===0||h===0||this.s.a<.004)return;
   this.emit('<rect x="'+num(Math.min(x,x+w))+'" y="'+num(Math.min(y,y+h))+'" width="'+num(Math.abs(w))+'" height="'+num(Math.abs(h))+'"'+this.style(false)+'/>' )
 }
 clip(){
   const id=this.id+'c'+ ++this.serial;
   this.defs+='<clipPath id="'+id+'"><path d="'+this.d+'"'+attr(this.s.m)+'/></clipPath>';
   this.s.clip+=(this.s.clip?' ':'')+id
 }
 measureText(str){return {width:parseFloat(this.s.font.replace('italic ',''))*str.length*.61}}
 text(value,x,y,stroke){
   const s=this.s;
   if(s.a<.004)return;
   const size=parseFloat(s.font.replace('italic ','')),face=s.font.split('px ')[1];
   const family={song:'STSong,SimSun,Songti SC,Noto Serif CJK SC,serif',kaix:'STKaiti,KaiTi,Kaiti SC,STSong,Noto Serif CJK SC,serif',
   kai:'KaiTi,STKaiti,serif',fang:'FangSong,STFangsong,serif',atlasHand:'STXingkai,STKaiti,KaiTi,serif'}[face]||'Georgia,Times New Roman,serif';
   this.emit('<text x="'+num(x)+'" y="'+num(y)+'" font-size="'+num(size)+'" font-family="'+family+'" text-anchor="'+(s.align==='center'?'middle':s.align==='right'?'end':'start')+'"'+
    (s.base==='middle'?' dominant-baseline="central"':'')+(s.font.includes('italic')?' font-style="italic"':'')+this.style(stroke)+'>'+safe(value)+'</text>')
 }
 fillText(v,x,y){this.text(v,x,y,false)}
 strokeText(v,x,y){this.text(v,x,y,true)}
 freeze(){
   if(this.sealed)return;
   const block=make('g',this.id);
   block.innerHTML='<defs>'+this.defs+'</defs>'+this.data;
   staticDefs.append(block);this.sealed=true;this.data='';this.defs='';this.local.clear()
 }
 place(sheet,x,y,w=sheet.width,h=sheet.height){
   if(this.s.a<.003||!w||!h)return;
   if(sheet.freeze)sheet.freeze();
   this.save();this.translate(x,y);this.scale(w/sheet.width,h/sheet.height);
   if(this.main&&!this.s.clip){
     this.flush();this.parts.push({id:sheet.id,m:this.s.m,a:this.s.a})
   }else this.emit('<use href="#'+sheet.id+'"'+attr(this.s.m)+alphaAttr(this.s.a)+'/>' );
   this.restore()
 }
 flush(){if(this.data){this.parts.push(this.data);this.data=''}}
 finish(){
   if(this.stack.length)throw Error('Open groups: '+this.stack.length);
   this.flush();frameDefs.innerHTML=this.defs;present(this)
 }
}
const plate=(id,width,height)=>({id,width,height});
const sheet=new Plot(1280,720,true);
let c=sheet;
const tilePaper=plate('blankPaper',1280,720);
function paperField(){
 c.reset();
 c.place(tilePaper,0,0)
}

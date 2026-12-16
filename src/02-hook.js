// The outer sweep of one stroke is the inner cradle of the other.
// Ink is written once, from opposite ends. A lifted nib leaves no branch.
function entwine(x,y,k=1){
 const local=(a,b)=>[x+k*a,y+k*b];
 const r=V.curve([-283,66],[-211,70,-134,106,-37,106],
   [47,106,98,58,98,-7],[98,-53,65,-86,17,-86],
   [-33,-86,-69,-52,-69,-4],[-69,26,-49,52,-21,52],
   [-9,52,-3,50,3,47]);
 const b=r.map(([u,v])=>[-u,-v]).reverse();
 return {R:mapped(local,r),B:mapped(local,b),local}
}
function brushHook(P,pts,color,w,q,after,accent=true){
 if(pts.length<2||q<.0001)return;
 let row=mapped(P,pts),n=row.length;
 let widths=row.map((p,i)=>{
   let s=1-(n-1-i)/Math.max(1,n-1);
   let f=S(.74,1,q)*S(.62,.94,s);
   return w*(1+.041*sin(i*.143)+.19*f+.23*S(.97,1,s)*S(.945,1,q))
 });
 sizePath(row,color,widths);
 let end=row.at(-1);dot(...end,widths.at(-1)*.5,color);
 if(q>.94&&accent){
   let a=S(0,.36,after)*(1-S(.64,1.42,after));
   if(a>0)alp(a,()=>{
    let b=row.slice(-15);
    let path=b.map(([x,y],i)=>[x,y+w*.2*cos(.17*i)]);
    sizePath(path,'#efbd66',path.map((_,j)=>w*.209*sin(pi*j/path.length)),.83);
    glow(...end,9*w,'#ffca68',.19);
    dot(...end,w*.215,'#f6ca72');
   })
 }
}

function pilgrimLines(){
 const rays=[];
 for(let i=0;i<48;i++){
  let b=.34+.145*i+.056*sin(5.1*i),len=1.91+.28*cos(i*5.3);
  let angle=i*2.39996323+.4,v=cos(angle),w=sin(angle),
    h=170+111*sin(i*5.6),f=2.1*i,
    cx=435*sin(i*1.47),cy=(i%2?-1:1)*(39+207*(.5+.5*sin(1.2*i+.4)));
  let path=V.route(samples(132,u=>{
    let x=2230*(u-.5),y=h*(.83*sin(u*5.7+f)+.31*cos(u*9-f));
    return [cx+v*x-w*y,cy+w*x+v*y]
  }));
  rays.push({b,len,path,a:.188+.032*sin(i*11),width:1.53+.17*sin(i*24),l:620+140*cos(i*3.8)})
 }
 return (t,P,z)=>{
  if(t<.34||t>=9.42)return;
  const [ax,ay]=P(-4330,-182,-470);
  for(let {b,len,path,a,width,l} of rays){
   let k=(t-b)/len;if(k<=0||k>=1)continue;
   let hi=(path.L-l)*k+l;
   let pts=samples(96,u=>{
     let [x,y]=path.pos((hi-(1-u)*l)/path.L);
     return [642+x+(ax-640)*.048,361+y+(ay-360)*.09]
   });
   sizePath(pts,'#757068',pts.map((_,j)=>width*pow(Math.max(0,sin(pi*j/96)),.34)),a*S(0,.19,k)*(1-S(.78,1,k))*(1-S(7.36,9.34,t)))
  }
 }
}
function voiceName(P,z,t){
 if(t<17.32||t>=20.7)return;
 for(let j=0;j<2;j++){
  let [x,y]=P(j?-872:-1355,j?-5:-5),f=t-(j?17.57:17.32);
  if(f<0||x< -220)continue;
  c.save();c.translate(x,y);c.scale(z,z);
  const gold='#ac7935',span=j?90:68;
  for(let i of [-1,1]){
   let u=S(.08,.74,f);
   let pts=samples(40,v=>[i*(span+(131-span)*u*v),-.1-3.7*sin(pi*u*v)]);
   sizePath(pts,gold,pts.map((p,k)=>.2+1.09*sin(pi*k/40)),.87*u);
   let [xx,yy]=pts.at(-1);
   alp(u,()=>{dot(xx,yy,1.55,gold);glow(xx,yy,8,'#efb351',.57)});
   if(u>0&&u<1)glow(xx,yy,14,'#ebb448',sin(pi*u)*.66,.33)
  }
  if(!j){
   for(let i=0;i<2;i++){
    let age=f-.109*i,q=S(0,.35,age);
    if(age<=0)continue;
    let ch='演唱'[i];
    c.save();c.translate(i?24:-24,(1-q)*6+(i?1:-1));c.rotate(i?.047:-.043);
    c.textAlign='center';c.font=(i?'34px kaix':'32px song');
    typeDust(ch,32,age,gold);
    c.fillStyle='#46332a';c.globalAlpha=q;c.fillText(ch,0,11);c.restore()
   }
  }else{
   let text='hanser',u=S(0,.62,f);
   c.textAlign='center';c.font='italic 37px Georgia, georgi';
   let width=c.measureText(text).width+16;
   c.save();c.beginPath();c.rect(-width/2,-31,width*u,60);c.clip();c.fillStyle='#7d3426';c.fillText(text,0,11);c.restore();
   for(let i=0;i<38;i++){
    let k=clamp((f-.32*i/38-.1*sin(i*4))/.39);
    if(k<=0||k>=1)continue;
    alp(sin(pi*k),()=>dot((i/38-.5)*width,10-(1-k)*(17+11*sin(i*13)),.55+.38*cos(i),gold))
   }
  }
  c.restore()
 }
}

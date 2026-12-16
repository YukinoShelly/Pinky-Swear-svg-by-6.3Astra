/* The folded poem, below the original pen paths. All motifs are on the
   same paper as the luminous twin rings. The middle is left for the title. */
function paintKeepsake(adapter,hero=1){
 const [cx,cy]=adapter(Atlas.O,Atlas.L),[ex,ey]=adapter(...Atlas.location(pi/2));
 const rx=(ex-cx)/520,ry=(ey-cy)/520;
 c.save();c.transform(rx,ry,-ry,rx,cx,cy);c.translate(-675,-675);
 c.globalAlpha*=clamp(hero);
 let seed=520042;
 const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const at=(hr,h=0)=>{
   const [x,y]=Atlas.location(hr*pi/6,h);
   return [675+520*(x-Atlas.O)/Atlas.L,675+520*(y-Atlas.L)/Atlas.L]
 };
 function path(color,p){
  c.fillStyle=color;c.beginPath();c.moveTo(...p[0]);
  for(let a of p.slice(1))a.length===2?c.lineTo(...a):a.length===4?c.quadraticCurveTo(...a):c.bezierCurveTo(...a);
  c.fill()
 }
 const gold='#bd8c41',lake='#447378',pine='#264849';
 function wisp(x,y,w,h,tone,alpha,angle=0){
   glow(x,y,w,tone,alpha,h/w,angle);
   for(let i=0;i<18;i++){
    let dx=(r()-.5)*w*1.43,dy=(r()-.5)*h*.85+dx*angle;
    glow(x+dx,y+dy,w*(.16+.45*r()),tone,alpha*r()*.51,h/w*(.25+.52*r()),angle)
   }
 }
 function tree(x,y,s){
   c.save();c.translate(x,y);c.scale(s*(r()>.5?-1:1),s);
   sizePath([[0,0],[-3,-8],[2,-14],[0,-22],[4,-26]],pine,[2.1,1.8,1.2,.8,.5]);
   for(let i=0;i<5;i++){
     const dx=(i%2?-1:1)*(9-i)+r()*3,y=-10-i*3.7;
     line([[0,y+5],[dx,y+1],[dx+2,y-3]],pine,.8);
     for(let k=0;k<19;k++){
       const x=r()*12-6;
       line([[dx+x*.61,y+1],[dx+x,y-4+r()*1.5+x*x*.07]],k%6?pine:'#6a845b',.6+r()*.97,.84)
     }
   }
   c.restore()
 }
 function crag(x,y,w,h,tone,a,n=0){
   const dark=tone==='jade',p=r()*9,slant=r()*.32-.16;
   const pt=u=>{
     const f=(1-Math.abs(u)**1.28)**1.62,phase=u*8+p;
     const k=(.097*sin(phase)+.059*cos(phase*2.7)+.031*sin(phase*6.34)+.015*sin(phase*17.49)+.006*sin(phase*35.13))*(1-u*u);
     return [x+w*(u+slant*f),y-h*(f+k)]
   };
   const ridge=samples(385,u=>pt(2*u-1));
   const grad=(...v)=>{
    let g=c.createLinearGradient(0,y-h*1.14,0,y);
    for(let k=0;k<v.length;k++)g.addColorStop(k/(v.length-1),v[k]);
    return g
   };
   alp(a,()=>{
    path(dark?grad('#35687b','#318887','#86a278','#c6b47900'):grad('#628ca1','#77a3a6','#99b4a6','#e8daac00'),ridge);
    c.save();c.clip();
    const wash=grad('#143955c8','#28565284','#38564900'),fleck=grad('#f8f1adb8','#f9f4c688','#f7e7ba00');
    for(let i=0;i<192;i++){
      const u=r()*1.88-.94,[X,Y]=pt(u),dx=(u*.72-slant*.53)*w;
      let L=(y-Y)*(.41+.59*r()),p=samples(15,q=>[X+dx*q**1.34+w*q**.4*(sin(q*6+u*5)*.031+.011*sin(15*q+2*u)+.003*r()),Y+q*L]);
      let W=i%9===0?w*(.032+.15*r()):.22+.61*r();
      sizePath(p,i%5===0?fleck:wash,p.map((v,k)=>W*(1-k/16)**.71),i%9===0?.28:.39)
    }
    c.restore();
    line(ridge,grad('#365862','#407069','#25615900'),.93,.91);
    line(ridge.map(([x,y])=>[x,y+.86]),grad('#f0da92','#f7d482','#d6bb6900'),.56,.9);
    for(let i=0;i<146;i++){
      const u=r()*1.47-.735;
      if(sin(16*u+p)+.32*cos(40*u)<.08)continue;
      const [X,Y]=pt(u);
      dot(X,Y+2.3*r()-.38,r()*.85+.18,i%6?pine:'#d1af74')
    }
    for(let i=0;i<n;i++){let [X,Y]=pt(.37*sin(7*i+p)+.079*r());tree(X,Y+2,.20+.44*r())}
    wisp(x,y-3,w,.13*w,'#fff9e8',.64)
   })
 }
 function cloudRibbon(x,y,s,d){
  c.save();c.translate(x,y);c.scale(s*d,s);
  for(let j=0;j<3;j++){
    const lane=V.curve([-140,2],[-61,2,-52,-4,6,-2],[63,0,42,-34,19,-21],[4,-12,38,-6,27,-17]);
    line(lane,j===0?'#fff8db':gold,j?.95:5.2,j?.43:.79);
    line(V.curve([24,-3],[55,-9,94,-3,138,-9]),j?gold:'#fffbea',j?.62:3.28,j?.44:.8);
    c.translate(14,5);c.scale(.88,.83)
  }
  c.restore()
 }
 function crane(x,y,s,a){
   c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
   c.save();c.rotate(s>.8?.47:.08);
   path('#4a6061',[[-10,0],[-12,-24,-9,-39,-26,-72],[4,-50,13,-14,8,2]]);
   path('#f5e6be',[[-8,-1],[-11,-28,-6,-37,-18,-63],[2,-45,6,-19,7,-2]]);
   for(let j=0;j<5;j++)line([[-4+j,-10],[-8-j*3,-41-3*j]],'#dcc390',1,.81);
   c.restore();
   path('#34444a',[[-38,6],[-18,-7,6,-4,14,0],[25,-1,30,-19,42,-17],[55,-14],[42,-13],[37,-14,26,6,16,5],[0,8,-8,11,-38,6]]);
   path('#fffae6',[[-29,4],[-8,-8,11,1,19,-1],[28,-3,30,-17,39,-17],[37,-16,26,5,16,4],[8,6,-4,9,-29,4]]);
   path('#ad3026',[[34,-16],[36,-20,44,-19,45,-16]]);
   for(let i=0;i<2;i++)line([[-21,6+i],[-64,9+3*i]],'#39464c',1.36);
   c.save();c.rotate(s>.8?-.43:-.30);
   for(let i=0;i<8;i++){
     let tx=-65+i*6,ty=-32-i*4.15;
     path(i<5?'#283e45':'#536461',[[1,-1],[tx*.71,-10,tx+3,ty+11,tx,ty],[-38,ty*.79,-13,ty*.59,6,-4]]);
     line([[tx+5,ty+5],[tx*.72,ty*.67]],'#aca98d',.72)
   }
   path('#fffbea',[[-18,3],[-29,-13,-30,-34,-38,-42],[-28,-37,-19,-42,-15,-42],[-2,-32,0,-12,9,3]]);
   for(let i=0;i<8;i++)line([[-1-i*2,0],[-13-3.2*i,-35+3*sin(i)]],'#b7a071',.71,.69);
   c.restore();c.restore()
 }
 function lamp(x,y,s,r){
   c.save();c.translate(x,y);c.scale(s,s);c.rotate(r);
   glow(0,2,49,'#ffc04e',.66);
   let g=c.createLinearGradient(0,-26,0,26);
   for(let [k,v] of [[0,'#af3a2a'],[.33,'#e87132'],[.81,'#f4ae42'],[1,'#fff3b5']])g.addColorStop(k,v);
   path(g,[[-10,25],[-25,-9,-23,-18,-15,-22],[-10,-25,11,-25,15,-22],[23,-19,25,-9,10,25]]);
   for(let dx of [-13,-5,5,13])line([[dx,-21],[dx*.85,20]],'#fff7ca',.71,.52);
   line([[-10,25],[10,25]],'#7d4a2d',1.2);
   glow(0,17,13,'#fff7b7',.89);
   c.restore()
 }
 // Beside the ridge the silver river curls through a pair of cranes.
 wisp(764,312,318,141,'#6b979e',.31,-.014);
 wisp(861,383,203,203,'#3c728a',.38,.25);
 wisp(794,311,196,133,'#385778',.53,.4);
 wisp(920,388,256,31,'#c1e1db',.51,.59);
 for(let i=0;i<570;i++){
   let u=r(),x=518+488*u,y=274-28*sin(4*u)+138*u*u+(r()+r()-1)*108;
   let sz=(.34+1.19*r()**4)*sin(pi*u)**.56;
   alp(.31+.64*r(),()=>dot(x,y,sz,i%5===0?'#fbd079':'#fffcec'));
   if(i%27===0&&sz>.56){
     path('#fff7db',[[x,y-6],[x+1,y-1],[x+6,y],[x+1,y+1],[x,y+6],[x-1,y+1],[x-6,y],[x-1,y-1]])
   }
 }
 c.save();c.translate(13,-14);
 glow(811,296,104,'#ffe3a8',.41);
 path('#fff5d4',[[843,266],[837,304,802,330,771,297],[781,346,855,338,843,266]]);
 c.restore();
 crane(794,387,.79,-.047);crane(699,312,.59,.12);
 for(let [x,y,w,h] of [[414,406,136,80],[544,409,194,154],[655,410,142,96]])crag(x,y,w,h,'mist',.64);
 for(let [x,y,w,h] of [[354,449,108,80],[446,444,124,126],[537,443,129,82],[629,431,101,76]])crag(x,y,w,h,'jade',.81,4);
 cloudRibbon(515,418,.72,1);
 for(let i=0;i<4;i++){
   const [x,y]=at([1.78,2.11,2.43,2.67][i],[990,952,728,1395][i]);
   lamp(x,y,[.48,.76,1,.54][i],[.21,-.11,.05,.13][i])
 }
 // A lone skiff between banks of mineral blue.
 wisp(672,1003,391,153,'#77b2ad',.36);
 wisp(792,918,294,91,'#efb464',.46,-.13);
 glow(781,913,101,'#f8bf6a',.45);
 alp(.94,()=>dot(781,912,24,'#e79655'));
 wisp(780,933,173,21,'#fff9de',.97,-.023);
 for(let [x,y,w,h] of [[457,989,128,88],[562,978,156,104],[646,975,106,46],[842,969,129,45],[891,968,93,82]])crag(x,y,w,h,'mist',.68);
 for(let [x,y,w,h] of [[419,1009,104,91],[531,1008,112,83],[877,987,85,62]])crag(x,y,w,h,'jade',.88,4);
 cloudRibbon(840,960,.53,-1);
 for(let i=0;i<280;i++){
   let x=362+562*r(),f=1-((x-648)/295)**2,y=988+115*r()*f;
   let w=(4+r()*19)*f;
   line([[x-w,y],[x+w,y+.36*sin(i)]],i%3?'#35716d':'#fff9db',.47+r()*.76,.12+r()*.33)
 }
 for(let i=0;i<60;i++){
   let x=779+(r()+r()-1)*68,y=953+r()*117;
   line([[x-18*r(),y],[x+21*r(),y+.36*sin(i)]],i%2?'#dca44e':'#fffcdf',.72+r(),.68)
 }
 for(let i=0;i<42;i++){
   let x=633+(r()+r()-1)*76,y=1034+r()*74;
   line([[x-20*r(),y],[x+16*r(),y+.24]],i%3?'#537577':'#df9656',1.3,.22)
 }
 riverSkiff(658,1032,1.33,29.66,1);
 // A small willow on the nearer promontory.
 path('#516d5a',[[400,1031],[426,1029,439,1014,469,1021],[497,1020,514,1032,557,1032],[522,1038,469,1037,400,1031]]);
 line([[420,1029],[459,1021],[511,1029],[552,1032]],'#ceb56e',1.53);
 for(let j=0;j<3;j++){
   let x=438+28*j,y=1029;
   sizePath(V.curve([x,y],[x+10,y-20,x-6,y-37,x+23,y-79]),'#4f5445',samples(V.curve([x,y],[x+10,y-20,x-6,y-37,x+23,y-79]).length-1,u=>6-5*u));
   for(let i=0;i<11;i++){
    let ox=x+20+(r()-.5)*63,oy=y-85+r()*27,dx=6+r()*17,dy=19+47*r();
    line([[x+13,y-57],[x+18,y-64],[ox,oy]],pine,1.13,.69);
    line(V.curve([ox,oy],[ox+9,oy+6,ox+dx,oy+dy*.58,ox+dx,oy+dy]),'#425638',.62);
    for(let k=1;k<18;k++){
      let u=k/19,a=ox+dx*(1-(1-u)**2),b=oy+dy*u;
      line([[a,b],[a+(k%2?3:-2),b+4*r()]],i%4?'#527447':'#afb565',1.51,.94)
    }
   }
 }
 // A single flowering bough curls back into the scroll from the long road.
 function blossom(x,y,k,a,bud){
    c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
    glow(0,0,2.61,'#bf4236',.25);
    if(bud){dot(0,0,.70,'#972c24');dot(-.20,-.25,.42,'#cd5b46')}
    else{
     for(let i=0;i<5;i++){
       c.rotate(1.257);
       alp(.69+.22*r(),()=>path(i%2?'#a7332a':'#cb5143',[[0,0],[-.59,-.13,-.81,-1.07,-.22,-1.15],[.71,-1.40,.73,-.27,0,0]]))
     }
     dot(0,0,.28,'#78271f');
     for(let i=0;i<6;i++){
      c.rotate(1.047);
      line([[0,0],[.07,-.5]],'#ffdf94',.078);dot(.07,-.5,.104,'#ffdb8f')
     }
    }
    c.restore()
 }
 wisp(271,707,125,91,'#eab7a0',.25,.12);
 const boughs=[
  [[165,784],[183,758],[208,746],[238,739],[266,697],[303,681],[331,648],[369,637]],
  [[234,742],[258,749],[297,738],[335,751],[354,742]],
  [[243,731],[238,692],[247,664],[239,638],[249,613]],
  [[265,698],[289,698],[320,723],[343,713]],
  [[302,681],[293,644],[298,614],[317,580]],
  [[328,652],[347,662],[372,656]],
  [[245,664],[230,656],[225,641]]
 ];
 for(let [i,pts] of boughs.entries()){
   let fine=[];
   for(let k=1;k<pts.length;k++){
     let [x,y]=pts[k-1],[u,v]=pts[k];
     for(let j=0;j<18;j++){
       let a=j/18;
       fine.push([mix(x,u,a)+sin(5*a+k*4)*sin(pi*a)*2+.38*r(),mix(y,v,a)+cos(3*a+k*6)*sin(pi*a)*2+.46*r()])
     }
   }
   let W=fine.map((_,j)=>(i===0?5*S(0,29,j):i<5?2.36:1.37)*(.09+.91*(1-j/fine.length)**.81)*(.87+.23*r()));
   sizePath(fine,'#724935',W.map(v=>v+2.1),.13);
   sizePath(fine,'#4c3930',W,.91);
   for(let j=0;j<fine.length;j+=2){
    let [x,y]=fine[j];dot(x+3*r(),y+4*r()-2,.55*r(),gold)
   }
   for(let j of [fine.length-1,fine.length-8,Math.round(fine.length*.57),Math.round(fine.length*.36)]){
     let [x,y]=fine[j],dx=(r()-.5)*13,dy=-11*r(),g=r();
     line([[x,y],[x+dx,y+dy]],'#4d4134',.83);
     blossom(x+dx,y+dy,2.32+3.69*r(),g*6.28,g<.33);
     if(g>.51)blossom(x,y,2.38+4.92*r(),g*5.3,false)
   }
 }
 for(let j=0;j<11;j++){
   c.save();c.translate(300+82*r(),760+r()*38);c.rotate(r()*pi);c.scale(1,.55);
   alp(.69,()=>dot(0,0,1.36+r()*1.79,'#af3b35'));c.restore()
 }
 c.restore()
}

/* Waterside chapters of the long handscroll. All distances are in design
 * points. Re-entrant, local random streams keep clouds and buildings still
 * even on a random seek or while a range of frames is being rendered. */
const inkGarden=(()=>{
 const {curve,route}=V,brush='#364847',warm='#b07839',gold='#cf9841',ivory='#fff3d3',russet='#9d4934';
 let n=10;
 const rn=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const slot=(t,a,b,d,e)=>S(a,b,t)*(1-S(d,e,t));
 function here(x,y,k,f,flip=1,r=0){
   c.save();c.translate(x,y);c.rotate(r);c.scale(k*flip,k);f();c.restore()
 }
 function solid(pts,col,a=1){
   if(a<=0||pts.length<3)return;
   c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
   c.closePath();c.fillStyle=col;let old=c.globalAlpha;c.globalAlpha*=clamp(a);c.fill();c.globalAlpha=old
 }
 function stroke(p,w,col,a=1,tail=.1){
   sizePath(p,col,p.map((_,j)=>w*mix(1,tail,j/(p.length-1))),a)
 }
 function grade(y,h,col,a,x=0){
   let g=c.createLinearGradient(0,y,0,y+h);
   g.addColorStop(0,col+'00');g.addColorStop(.5,col);g.addColorStop(1,col+'00');
   alp(a,()=>{c.fillStyle=g;c.fillRect(-500+x,Math.min(y,y+h),2500,abs(h))})
 }
 // A sheet behind the main ink moves through lesser angles.
 function drift(cam,at,depth,f){
   let [x,y,z,ox,oy,roll]=cam,par=1/(1+depth),k=1+Math.tanh(Math.log(z))*.46*par;
   c.save();c.translate(640+(ox-640+at-x)*par,360+(oy-360)*par);
   c.scale(k,k);c.rotate(roll*par*.13);c.translate(-640,-360);f();c.restore()
 }
 function cloudlet(x,y,n,k,col,a,flipped=1){
  here(x,y,k,()=>{
    alp(a,()=>{
      const qs=curve([-211,23],[-149,23,-102,19,-88,13],[-60,2,-43,-26,-20,-25],[15,-24,14,-1,47,-7],[64,-9,78,-39,96,-40],[120,-41,127,-22,153,-22],[186,-23,229,-25,286,-25]);
      const pts=qs.map(([x,y])=>[x,y+3*sin(x*.02+n)]);
      for(let j=0;j<3;j++){
        let p=pts.map(([x,y],i)=>[x,y+7*j+6*j*sin(x*.009)]);
        sizePath(p,col,p.map((_,i)=>1.17*pow(sin(pi*i/p.length),.6)),.96-.19*j)
      }
      let curl=samples(77,q=>{let a=pi*.52-TAU*q,s=13*(1-q*.89);return [77+s*cos(a),-13+1.04*s*sin(a)]});
      line(curl,col,.92,.72)
    })
  },flipped)
 }
 // Distant peaks are outlined from a single irregular contour. The short
 // capillary marks run down the flanks, not across the lyric clearings.
 function hill(x,y,k,j,pal,opacity=1){
   n=12341+j*901;const [high,low,edge]=pal;
   let F=q=>Math.max(0,sin(q*pi))**.71*(128+49*sin(7*q+j)+26*sin(16*q+2*j)+7*sin(42*q+j)+5*cos(q*86+j*.6)+1.7*sin(q*174+j)+2*sin(323*q));
   here(x,y,k,()=>{
    let p=samples(298,q=>[-262+524*q,-F(q)-rn()*1.6]);
    let g=c.createLinearGradient(0,-171,0,0);
    g.addColorStop(0,high);g.addColorStop(.35,high+'d5');g.addColorStop(.75,low+'96');g.addColorStop(1,low+'00');
    solid(p,g,opacity);
    line(p,edge,1.02,opacity*.4);
    for(let i=0;i<61;i++){
     let q=.04+.92*rn(),d=F(q),dx=262*(2*q-1),si=q<.5?-1:1;
     let v=.23+.77*rn();
     let path=samples(12,u=>[dx+si*d*(.28+.12*sin(q*19))*u*v+u*(3.5*sin(u*21+i)+4*cos(u*7+i)),(-d+4)*(1-u*v)]);
     stroke(path,1+rn()*6,i%4?edge:ivory,opacity*(.06+rn()*.135));
     if(i%3===0)line(path,edge,.58,opacity*.25)
    }
    for(let i=0;i<96;i++){
      let u=.09+.8*rn();if(sin(29*u+j)<.27)continue;
      alp((.19+.3*rn())*opacity,()=>dot(524*u-262,-F(u)+rn()*8,1+1.7*rn(),edge))
    }
   })
 }
 // Tile roofs on whitewashed walls. Roof ties and windows remain fractional
 // strokes at a distance and gradually surface through the mist.
 function roof(x,y,k,w,tones,lit=0){
   here(x,y,k,()=>{
    let [wood,wall,tile]=tones;
    let a=[[-w*.82,0],[-w*.82,-33],[w*.74,-41],[w*.74,0]];
    solid(a,wall);solid([[w*.5,0],[w*.5,-29],[w*.83,-35],[w*.83,-3]],wood,.24);
    line([[-w*.82,0],[w*.74,0]],tile,2.3,.9);
    for(let i=-2;i<=2;i++){
      let X=i*w*.284;
      c.fillStyle=wood;c.fillRect(X-2.2,-23,4.4,13);
      if(i%2===0&&lit){glow(X,-18,18,'#f6b654',.66*lit);alp(lit,()=>{c.fillStyle='#ffda85';c.fillRect(X-1.7,-22,3.4,8)})}
    }
    let l=curve([-w*1.09,-40],[-.85*w,-29,-.55*w,-41,-.36*w,-56],[.35*w,-56],[.52*w,-42,w*.82,-28,w,-41],[w*.91,-29],[-.92*w,-27]);
    solid(l,tile);line(l.slice(0,-1),wood,1.4);
    line([[-.38*w,-57],[.41*w,-57]],wood,2.4);
    for(let i=-6;i<7;i++)line([[i*w*.051,-54],[i*w*.135,-32]],wall,.81,.31);
    line([[-w,-30],[w*.95,-30]],tile,2.5)
   })
 }
 function tower(x,y,k){
   here(x,y,k,()=>{
    let tile='#3a5256',linen='#e4d9b1',wood='#755337';
    for(let i=0;i<5;i++){
     let w=33-3.91*i,a=-i*23;
     solid([[-w*.61,a+5],[w*.61,a+5],[w*.61,a-16],[-w*.61,a-16]],wood);
     for(let j=-2;j<=2;j++)line([[j*w*.23,a+4],[j*w*.23,a-13]],linen,w*.089,.73);
     let rim=curve([-w*1.22,a-20],[-w*.91,a-11,-w*.35,a-23,0,a-36],[w*.35,a-23,w*.91,a-11,w*1.22,a-20],[w*.78,a-11],[-w*.78,a-11]);
     solid(rim,tile);line([[-w*.95,a-12],[w*.95,a-12]],gold,1.1);
    }
    line([[0,-123],[0,-146]],wood,1.7);for(let j=0;j<3;j++)dot(0,-128-j*4,2.7-.3*j,wood)
   })
 }
 function bank(x,y,k,light=0,pagoda=true){
  here(x,y,k,()=>{
   n=481;
   for(let i=0;i<122;i++){
     let a=rn()*619-305,v=Math.max(0,cos(a*.005)),h=(4+rn()*65)*v;
     let col=i%3?'#63756a':'#928148';
     line([[a,0],[a,-h]],col,.9,.63);
     for(let j=0;j<4;j++)alp(.14+rn()*.31,()=>dot(a+12*rn()-6,-h+8*rn(),(3+rn()*9)*v,col))
   }
   if(pagoda)tower(67,-14,.79);
   for(let i=0;i<9;i++)roof(-181+i*44,3+sin(i*12)*5,.47+rn()*.44,37+rn()*22,['#585350','#eee3c8','#3a5151'],light);
   let mud=curve([-376,4],[-215,0,-144,-12,78,-4],[249,6,269,1,422,11]);sizePath(mud,'#515e4d',mud.map((_,i)=>sin(pi*i/mud.length)*11),.71);
   line([[-292,8],[217,9]],'#464f45',1.4,.7);
   for(let j=0;j<89;j++){
     let a=(rn()-.5)*580,b=rn()**1.85*53+14;
     line([[a,b],[a+19*rn()+5,b-.8]],j%2?'#345959':'#c49358',.4+1.5*rn(),.41*(1-b/74))
   }
  })
 }
 function bridge(x,y,k,lit=0){
  here(x,y,k,()=>{
    let front=curve([-226,0],[-147,-13,-97,-91,0,-91],[97,-91,147,-13,226,0]);
    const arc=samples(82,q=>[92*cos(q*pi),-73*sin(q*pi)]);
    solid([...front,...arc],'#54716d',.78);
    line(front,'#384f50',3.1);line(arc,'#f9e4b3',3.2,.85);
    let hand=front.map(([x,y])=>[x,y-16]);
    for(let j=0;j<front.length;j+=6){
     let [x,y]=hand[j];line([[x,y],[x,y+18]],brush,2.3);
     dot(x,y-1,2,brush)
    }
    line(hand,brush,1.66);line(hand.map(([x,y])=>[x,y+5]),brush,1.4);
    for(let i of [-1,1]){
      let z=62*i;line([[z,-85],[z,-144]],brush,2);
      line([[z,-142],[z+i*17,-142]],brush,1.4);
      glow(z+12*i,-130,32,'#ffb651',lit*.78);
      solid([[z+8*i,-140],[z+17*i,-140],[z+17*i,-121],[z+8*i,-121]],lit?'#ca5d27':'#945138')
    }
    alp(.18,()=>line(arc.map(([x,y])=>[x,-y*.61+8]),'#405551',2.2))
  })
 }
 function water(y,shine,k){
   n=8781;grade(y-58,281,'#86b3af',.23);
   glow(shine,y+36,230,'#efba6d',.31,.46);
   for(let i=0;i<184;i++){
    let x=rn()*1592-146,b=y+153*rn()**1.7,d=(7+rn()*53);
    let active=gauss(x-shine,84);
    line([[x,b],[x+d,b+.5*sin(i)]],active>.54?ivory:i%2?'#5a8482':'#a99764',.5+rn()*1.44,(.116+.112*rn()+active*.52)*(.65+.35*cos(k*1.4+i)))
   }
 }
 function swallow(x,y,scale,turn,t,offset=0){
  here(x,y,scale,()=>{
   const f=.6*sin(t*9.2+offset)+.4*sin(12.73*t+offset),a=(.58+f*.46);
   let b='#293c43';
   for(let j of [-1,1]){
     let dy=j*28*(.53+.58*a)+6*f;
     let wing=curve([3,2*j],[-3,10*j,-7,dy,-28-8*a,dy*1.26],[-17,dy*.73,-17,dy*.39,-10,4*j],[-4,0]);
     solid(wing,j>0?b:'#3e5055');
     stroke(curve([-4,3*j],[-6,8*j,-12,dy*.69,-21,dy]),1.3,'#aab0a0',.48);
     stroke(curve([-8,0],[-13,j*2,-30,j*8,-38,j*14]),4.1,b,.98,.06)
   }
   solid(curve([-19,0],[-9,-7,9,-8,15,-1],[11,5,-4,9,-19,0]),b);
   solid(curve([-11,.3],[-7,0,2,.4,5,2],[2,6,-9,4,-11,.3]),'#f6e6c7');
   dot(7,1,3.3,'#a5573c');dot(8,-2,.8,ivory);
   solid([[11,-2],[20,-2],[12,1]],'#493826')
  },1,turn)
 }

function spray(x,y,k,side,t){
  n=874;
  here(x,y,k,()=>{
   const limb=curve([-46,-84],[49,22,40,62,104,100],[145,123,232,113,288,169],[330,195,408,178,454,231]);
   stroke(limb,12,'#3b3f35',.91,.038);
   stroke(limb.map(([x,y],i)=>[x+.6*cos(i),y-1.85*sin(i*.02)]),3.4,'#926440',.68,.09);
   function flower(x,y,d,m){
     let turn=rn()*pi;
     for(let i=0;i<m;i++){
      let a=turn+TAU*i/5,l=d*(.94+.21*rn()),w=l*.39,ax=cos(a),ay=sin(a);
      let petal=curve([0,0],[w*.63,-l*.72,w*1.47,-l*.92,w*.41,-l],[-.02,-l*.96],[-w*.85,-l*1.24,-w*1.62,-l*.43,0,0]);
      let pp=petal.map(([u,v])=>[x+ax*u-ay*v,y+ay*u+ax*v]);
      let grad=c.createLinearGradient(x,y,x+l*ay,y-l*ax);
      grad.addColorStop(0,'#b23836');grad.addColorStop(.39,'#e08071');grad.addColorStop(1,(i%2?'#ffceae':'#fff2d8'));
      solid(pp,grad,.92);line(pp,'#b34c3e',.6,.84);
      line([[x,y],[x+ay*l*.82,y-ax*l*.82]],'#b94431',.43,.55);
      let u=x+ay*l*.38,v=y-ax*l*.38;line([[x,y],[u,v]],'#fff8d1',.52);dot(u,v,.82,'#ffdd8c')
     }
     dot(x,y,1.46,'#aa5323')
   }
   for(let j=0;j<16;j++){
    let f=.22+.045*j,pt=limb[Math.floor(limb.length*f)],sg=j%2?1:-1,L=51+73*rn();
    let [x,y]=pt;
    let tip=curve(pt,[x+.23*L,y+sg*.66*L,x+.69*L,y+sg*L,x+L,y+sg*L*.83]);
    stroke(tip,2.25,'#464736',.92);
    for(let i=1;i<=5;i++){
     let q=Math.round((tip.length-1)*(.16*i+rn()*.096)),[a,b]=tip[q],d=4+10*rn(),g=i%2?1:-1;
     line([[a,b],[a+d,b+g*d]],'#5e5740',.87);
     if(i===1||rn()<.26){
      let l=curve([a,b],[a+4,b+6*g,a+6,b+16*g,a+21,b+14*g]);
      sizePath(l,'#68845a',l.map((_,n)=>7*sin(pi*n/l.length)),.92)
     }
     if(i===3||rn()<.49)flower(a+d,b+g*d,5+rn()*8,rn()<.69?5:3);
     else dot(a+d,b+g*d,2.48,rn()<.36?'#9a3832':'#d8745b')
    }
   }
  },side,-side*.185)
 }
 function falling(t,opacity,dx){
  n=984;
  for(let i=0;i<32;i++){
   let f=(rn()+.095*t*(.58+.51*rn()))%1;
   let x=(rn()*1900-dx+3800)%1900-306-130*f+31*sin(t*2.5+i),y=f*874-59;
   let r=2.2+rn()*4.7;
   alp(opacity*(.26+.47*rn()),()=>{
    here(x,y,r,()=>{
      solid(curve([-.83,0],[-.98,-.61,-.21,-.87,.92,0],[.17,.21,-.52,.81,-.83,0]),i%2?'#dd6d59':'#c84c3a');
    },1,t*1.03+17*i)
   })
  }
 }
 function bamboo(x,y,k,sg,t){
   n=4451;here(x,y,k,()=>{
    for(let j=0;j<4;j++){
      let x0=j*53-93,y0=210+rn()*66,lean=rn()*.47-.06;
      let col=['#487269','#708562','#3e6a61','#487361'][j];
      for(let i=0;i<7;i++){
       let h=90+rn()*49,x1=x0+h*lean,y1=y0-h,b=6.2-i*.59;
       if(i===0)x0-=16;
       line([[x0,y0],[x1,y1]],col,b,.78);
       line([[x0+1.6,y0],[x1+1.6,y1]],'#acb178',.85,.71);
       line([[x1-b*.7,y1],[x1+b*.7,y1]],col,2.91);
       if(i>0&&i%2===j%2){
        let v=(i+j)%3?-1:1,br=curve([x1,y1],[x1+v*12,y1-36,x1+v*74,y1-74,x1+v*119,y1-61+2*sin(t*2)]);
        stroke(br,2.45,col);
        for(let m=0;m<11;m++){
         let u=.25+.73*rn(),[X,Y]=br[Math.floor(u*(br.length-1))],a=.056+.36*sin(t*1.3+i)*.21-1.1+rn()*2.7,l=37+rn()*58;
         let px=X+v*l*cos(a),py=Y+l*sin(a);
         let p=curve([X,Y],[X+v*10,Y-7,X+v*l*.63*cos(a),Y+l*.36*sin(a)-9,px,py]);
         sizePath(p,col,p.map((_,i)=>11*pow(Math.max(0,sin(pi*i/p.length)),1.02)*(1-i/p.length*.45)),.85)
        }
       }
       x0=x1;y0=y1-4
      }
    }
   },sg)
 }
 function lantern(x,y,k,bright,t,marked=false){
   here(x,y,k,()=>{
     glow(0,-4,102,'#ffbc5b',.38*bright,.92);
     let skin=curve([-16,19],[-24,6,-31,-26,-25,-33],[-19,-42,20,-42,24,-32],[28,-23,23,2,15,19],[3,22,-6,22,-16,19]);
     let wash=c.createRadialGradient(0,12,3,0,10,44);
     wash.addColorStop(0,'#ffedab');wash.addColorStop(.44,'#ffa741');wash.addColorStop(1,'#b34c31');
     solid(skin,wash);line(skin,'#a25d3e',1.19,.85);
     for(let j of [-1,1]){
      line([[14*j,-36],[7*j,19]],'#ab5136',.93,.63);
      line([[23*j,-24],[18*j,-2]],ivory,1.4,.74)
     }
     line(curve([-16,19],[-10,16,8,16,16,19]),'#914227',1.75);
     if(marked){
       // The two ink strokes meet again on a small painted lantern.
       const mark=entwine(0,-13,.056);
       for(let [p,col] of [[mark.B,'#643b31'],[mark.R,'#a82c20']]){
         line(p,col,1.18,.77)
       }
       line(curve([-9,19],[-3,36,-8,34,-4,43]),'#c84826',1.17,.93);
       line(curve([9,19],[6,27,2,29,7,36]),'#d38b36',1.08,.87);
       dot(-4,43,1.54,'#c47d24')
     }
     glow(0,10,19,'#fff7c4',.96+.04*sin(5*t),1.15);dot(0,9,2.88,'#fff9d9');
   },1,marked?.095*sin(t*2.64)+.035*cos(t*4.8):.098*sin(t*1.42+x))
 }
 // Unfurl the distant town like a silk landscape, with a warm sliver of sun.
 const jade=['#477477','#91b5a3','#36605f'],far=['#657d83','#c3b391','#796840'],umber=['#916348','#ddb96b','#805d3a'];
 function hamlet(cam,at,y,t,pastel,shift=0,lit=0){
   drift(cam,at,10,()=>{
    grade(y-295,429,lit?'#d78f63':'#e8aa70',.178);
    grade(y-59,203,'#689496',.154);
    for(let i=0;i<6;i++){
     let x=shift-319+i*394;
     hill(x,y+22,.83+.23*cos(i*3),i+2,i%3?jade:far,pastel*.5)
    }
    grade(y-96,173,'#fff2da',.51)
   });
   drift(cam,at,5.6,()=>{
     for(let i=0;i<5;i++){
       let x=shift-280+i*495;
       hill(x,y+38,.47+.17*sin(3*i-1),i+9,i%2?jade:far,pastel*.74)
     }
     water(y+17,929,t);
     alp(.47*pastel+.07,()=>{bank(shift+1033,y+25,.844,lit);bank(shift-163,y+29,.57,lit,false)});
     grade(y+3,169,'#fff6df',.31)
   })
 }

// A pair of ink swallows unfold with the letter. The first arcs out
 // through the upper rim as the skiff goes down through the lower knot.
 function daughtersOfSpring(t,P){
   for(let i=0;i<2;i++){
     const h=t-.14*i, a=slot(h,22.04,22.41,26.26,27.4);
     if(!a)continue;
     const X=spline([[22.04,443],[22.88,481],[23.47,516],[23.86,554],[24.52,617],[25.45,733],[26.25,877],[27.43,1130]],h)-i*(36+21*S(23.26,25.96,h));
     const Y=spline([[22.04,-194],[22.73,-219],[23.36,-253],[23.66,-287],[24.18,-361],[24.94,-395],[25.88,-379],[26.65,-404],[27.52,-501]],h)+i*23+3.6*sin(3*h+1.2*i);
     let [x,y]=P(X,Y),z=pScale(P,X,Y),v=S(22.06,24.04,h);
     let k=z*(.43+.36*v+.086*gauss(h-24.14,.598)-.28*S(24.31,27.37,h))*(1-.148*i);
     let turn=-.32-.577*gauss(h-23.73,.54)+.492*gauss(h-25.39,.577)+.104*sin(t*2.55+i*.75);
     alp(a*(.56+.44*v),()=>swallow(x,y,k,turn,t,i*1.76))
   }
 }

 function landscape(t,P,cam){
  if(t<21.5){
    let a=slot(t,.28,5.44,19.21,21.50),title=slot(t,11.88,14.28,19.21,20.76);
    alp(a,()=>{
     hamlet(cam,-3090,567+43*S(8.56,10.76,t),t,.635,-110);
     drift(cam,-2695,10,()=>{
       glow(1067,286,373,'#f5a361',.167,.86);
       cloudlet(399,152,342,.91,'#bc8441',.33);
       cloudlet(1345,312,66,1.19,'#ba8148',.38,-1);
     });
     alp(.65*(1-S(10.9,13.45,t)),()=>{drift(cam,-3290,2.05,()=>bridge(591,590+53*S(8.36,10.7,t),.75))})
    });
    let d=(cam[0]+4580);
    alp(title*.83,()=>{
      drift(cam,-1116,1.5,()=>{spray(1322,-15,.93,-1,t);spray(-57,-23,.855,1,t)});
    });
    falling(t,.65*slot(t,6.68,9.9,19.11,20.89),d*.43);

  }

  if(t>=44.5&&t<65.21){
   let a=slot(t,44.5,46.23,63.68,65.15),s=slot(t,48.7,50.7,53.76,55.54),g=S(54.02,57.91,t);
   alp(a,()=>{
    drift(cam,WX+1860,8.9,()=>{
      glow(909,473,550,'#edb177',.42,.74);
      hill(-11,576,.95,32,far,.273);hill(1245,553,1.29,8,jade,.41);
      hill(745,706,1.54,37,umber,.363);
      cloudlet(331,98,17,1.29,'#96763a',.27)
    });
    drift(cam,WX+3550,4.38,()=>{
      hill(283,662,.73,34,jade,.48);hill(1247,663,.89,32,umber,.45);
      water(577,859,t);alp(.55,()=>bank(118,573,.59));
      alp(.48+.21*g,()=>bridge(1020,636,.88,g));
      grade(483,240,'#f4e5c5',.33)
    });
    alp(s*.74,()=>drift(cam,WX+3060,1.935,()=>{
      bamboo(21,718,1.13,1,t);bamboo(1440,843,.86,-1,t)
    }));
    alp(slot(t,55.4,58.65,62.8,64.36),()=>{
      let v=(t-55.41)/8.54;
      for(let j=0;j<2;j++){
       let x=1370-1518*v+j*86;
       let y=464+139*gauss(v-.539,.14)+13*sin(v*13-.82*j)+36*j;
       c.save();c.translate(x,y);c.scale(-1,1);swallow(0,0,.94-.134*j,.18*cos(v*19-j),t,j*1.76);c.restore()
      }
    })
   })
  }
  if(t>=95.32&&t<107.64){
    let seam=slot(t,95.32,96.85,99.91,101.46);
    alp(seam,()=>{
     drift(cam,CUT+1100,7,()=>{
      cloudlet(217,121,87,1.27,'#ab773a',.56);cloudlet(1050,649,58,1.1,'#547785',.39,-1);
      hill(987,765,1.47,16,jade,.35);hill(89,772,1.2,11,far,.291)
     })
    });
    let back=slot(t,100.03,101.82,106.09,107.62);
    alp(back,()=>{
      hamlet(cam,CUT+2382,572,t,.655,60,1);
      drift(cam,CUT+2230,2.67,()=>{
        alp(.683,()=>bridge(626,656,.96,1));
        // The red pennant from the poem returns through the arch.
        if(typeof riverSkiff==='function'){
         let u=S(101.16,106.84,t),k=.36+.56*u;
         let x=607+42*u+236*S(102.41,106.84,t),y=627+54*S(101.11,104.58,t)+1.16*sin(3.1*t);
         riverSkiff(x,y,k,t,slot(t,101.1,102.12,106.21,107.32)*.97)
        }
        alp(.59,()=>{bank(129,656,.877,1,false);bank(1086,673,.54,1,false)})
      });
      n=6901;
      for(let i=0;i<91;i++){
       let x=rn()*1660-190-(cam[0]-CUT-2553)*.12,y=((t*.86+rn())%1)*847-79;
       if(x< -34||x>1320)continue;
       let u=12+rn()*29;
       line([[x,y],[x-u*.37,y+u]],'#708688',1.02,.111)
      }
      falling(t,.58,(cam[0]-CUT)*.55)
    })
  }
  if(t>=115.13&&t<130.54){
   let a=S(115.17,116.69,t),d=S(122.17,126.75,t);
   alp(a,()=>{
    hamlet(cam,2200,556,t,.613,105,d);
    drift(cam,3905,6.76,()=>{
     alp(.67,()=>{bank(638,654,.722,d,false);bank(86,669,.93,d,false)});
     grade(460,335,'#f3dbac',.22);
     cloudlet(195,140,89,.75,'#9b763b',.34);
    });
    if(typeof riverSkiff==='function'&&t>123.16){
      let u=S(123.16,130.36,t);
      riverSkiff(-31+367*u,699-11*u+.9*sin(2*t),.83-.26*u,t,.882*S(123.16,124.76,t));
      let a=slot(t,126.03,126.92,129.18,130.25);
      glow(-32+367*u,688-11*u,35,'#ffbd51',.63*a)
    }
    let b=slot(t,118.33,120.99,122.55,124.1);
    alp(.75*b,()=>drift(cam,WX-1660,1.94,()=>bamboo(1401,842,.84,-1,t)));
    alp(d,()=>{
     grade(-336,677,'#3e5685',.37);
     n=352;for(let i=0;i<22;i++){
       let u=rn(),x=rn()*1812-225+66*sin(t*.35+i*.56)-.118*(cam[0]-4117);
       let y=824-((t-122)*(.077+.055*rn())+rn()*.69)*781;
       if(x< -85||x>1385||y< -90||y>804)continue;
       let k=.13+u*u*.44;
       let clear=.24+.76*S(235,368,Math.hypot(x-558,y-351));
       if(x>822&&x<1214&&y<424)clear*=.21;
       alp(clear*(.44+.493*u),()=>lantern(x,y,k,1,t))
     }
     let f=S(123.42,126.71,t);
     alp(.85,()=>lantern(130+74*f,792-(t-123.57)*119,1.08,1,t,true));
     alp(.79,()=>lantern(1177+55*cos(t*.52),793-(t-124.21)*81,.71,1,t))
    })
   })
  }
 }
// The four stars in the letter meet at the wick on the first beat of
 // "童话". One sky lantern rises against the direction of the two birds.
 function lanternTale(t,P){
   if(t<25.13||t>29.82)return;
   let X=spline([[25.13,485],[25.51,483],[25.99,464],[26.52,410],[27.14,334],[28.17,236],[29.82,104]],t);
   let Y=spline([[25.13,-132],[25.53,-147],[25.99,-204],[26.52,-306],[27.18,-384],[28.16,-435],[29.82,-556]],t);
   const [x,y]=P(X,Y),z=pScale(P,X,Y);
   const grow=S(25.18,25.66,t),light=S(25.13,25.28,t);
   const k=z*(.24+.86*grow+.092*gauss(t-26.42,.46)-.49*S(26.53,29.34,t));
   const vanish=1-S(28.11,29.69,t);
   const fireX=x,fireY=y+10*k;
   const shine=light*(1-S(25.47,25.91,t));
   if(shine>0){
     glow(fireX,fireY,87*z,'#ffb238',.56*shine,.86);
     glow(fireX,fireY,30*z,'#ffc953',.87*shine);
     alp(shine,()=>dot(fireX,fireY,5.37*z,'#fffbd8'))
   }
   let stars=[[-38,28,20],[29,-34,29],[58,22,9],[-58,-27,11]];
   for(let [i,[dx,dy,r]] of stars.entries()){
     let a=slot(t,25.13+i*.032,25.29+i*.037,25.52+i*.06,25.81+i*.06);
     if(!a)continue;
     let u=S(25.27+i*.04,25.77+i*.057,t);
     let [A,B]=P(485+dx,-162+dy);
     let cx=mix(A,x,u)+z*(i%2?18:-17)*sin(pi*u),cy=mix(B,y,u)-z*16*sin(pi*u);
     let h=z*r*.71*(1-.64*u);
     alp(.83*a,()=>{
       glow(cx,cy,24*z,'#ffb230',.36);
       let p=curve([0,-h],[.8,-1,1,-.6,h*.61,0],[.6,1,.6,1,0,h],[-.9,1,-.4,1,-h*.61,0],[-.38,-1,-.7,-1,0,-h]);
       const points=p.map(([i,j])=>[cx+i,cy+j]);
       solid(points,'#ffdc7a',.78);line(points,'#b8792f',1.14*z,.88);
       dot(cx,cy,1.5*z,'#ffffff')
     })
   }
   alp(grow*vanish,()=>{
     // Gold dust peels away from the rim as the warm air lifts the paper.
     for(let j=0;j<13;j++){
       let d=t-25.44-j*.139; if(d<=0||d>1.25)continue;
       let u=d/1.25,drift=19*sin(3.33*j+u*1.74)+5;
       let [a,b]=P(X+drift+u*(39+16*cos(j*2.45)),Y+18+u*(56+31*sin(j*.32)));
       alp(sin(pi*u)*.9,()=>{
         dot(a,b,1.23*z,'#c58a2f');
         glow(a,b,5*z,'#ffc458',.6)
       })
     }
     lantern(x,y,k,1,t,true)
   })
 }

 landscape.lanternTale=lanternTale;
 landscape.birds=daughtersOfSpring;
 return landscape
})();

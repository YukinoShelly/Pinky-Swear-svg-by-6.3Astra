// Mineral inks for the two orbital scenes. All geometry is generated once.
// Camera motion, orbit depth, stellar flicker and disk clips live in the score.
function universePlates() {
  const {sin,cos,PI}=Math,TAU=PI*2,deg=PI/180;
  let seed=98701;
  const R=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const norm=()=>R()+R()+R()+R()-2;
  const fmt=n=>Math.round(n*10)/10;
  const point=(x,y)=>fmt(x)+' '+fmt(y);
  const path=(d,col,a=1,extra='')=>'<path d="'+d+'" fill="'+col+'" opacity="'+Math.round(a*1000)/1000+'" '+extra+'/>';
  const stroke=(d,col,w,a=1)=>path(d,'none',a,'stroke="'+col+'" stroke-width="'+(Math.round(1000*w)/1000)+'" stroke-linecap="round" stroke-linejoin="round"');
  const fill=id=>'url(#cosm'+id+')';
  const rect=(w,h,col)=>'<rect width="'+w+'" height="'+h+'" fill="'+col+'"/>';
  const stops=spec=>spec.map(([off,col,a=1])=>'<stop offset="'+off+'" stop-color="#'+col+'" stop-opacity="'+a+'"/>').join('');
  const radial=(id,spec,attrs='')=>'<radialGradient id="cosm'+id+'" '+attrs+'>'+stops(spec)+'</radialGradient>';
  const linear=(id,spec,attrs='x1="32%" y1="0%" x2="68%" y2="100%"')=>'<linearGradient id="cosm'+id+'" '+attrs+'>'+stops(spec)+'</linearGradient>';
  function spot(x,y,w,h,id,a=1,angle=0){
    return '<ellipse rx="'+fmt(w)+'" ry="'+fmt(h)+'" transform="translate('+point(x,y)+') rotate('+fmt(angle)+')" fill="'+fill(id)+'" opacity="'+fmt(a*100)/100+'"/>';
  }
  function flecks(density,fn,tones){
    // One stroked path per dust size, including glints much smaller than a pixel.
    const dots=tones.map(()=>[]);
    for(let i=0;i<density;i++){
      const [x,y,j,dx=0,dy=.1]=fn(i);
      dots[j].push(!dx && dy===.1?'M'+point(x,y)+'v.1':'M'+point(x,y)+'l'+point(dx,dy));
    }
    return dots.map((p,i)=>stroke(p.join(''),...tones[i])).join('');
  }
  function stone(x,y,w,h,angle,n=23,power=.4){
    let s=R()*6, b=R()*6, t=R()*6, co=cos(angle),si=sin(angle),r=0,d='';
    for(let i=0;i<n;i++){
      let a=TAU*i/n;
      r=r*.6+(R()-.5);
      let m=1+power*(.34*sin(s+3*a)+.31*sin(5*a+b)+.2*cos(8*a+t)+.46*r);
      let u=cos(a)*w*m,v=sin(a)*h*m;
      d+=(i?' ':'M')+point(x+u*co-v*si,y+u*si+v*co);
    }
    return d+'Z';
  }
  let defs=linear('Void',[[0,'0a182f'],[.46,'0e1b30'],[1,'18243b']]);
  for(const [key,col] of Object.entries({blue:'1887a0',ice:'95dfe1',haze:'d7dede',iron:'9c7f76',sand:'fbd194',deep:'040e22',sea:'247785',sky:'aacdae',sage:'366451',cloud:'fff8ef',maria:'805f44',crater:'674831'})){
    defs+=radial(key,[[0,col],[.46,col,.48],[1,col,0]]);
  }
  // The diagonal of the star atlas is the same as the one on the paper page.
  function galaxy(){
    const ridge=x=>579-.75*x+.000141*x*x+56*cos(x*.0069-.93);
    const edge=x=>1-.78*Math.min(1,Math.max(0,(x-752)/282));
    const bed=x=>ridge(x)+17*cos(x*.011)+15*sin(x*.022)+6*cos(x*.06)-5*cos(x*.124);
    let s='<g id="spaceSky">'+rect(1560,956,fill('Void'))+'<g transform="translate(125 135)">';
    for(let i=0;i<34;i++){
      const x=R()*1600-167, y=R()*1000-151;
      s+=spot(x,y,100+R()*385,90+R()*167,['deep','blue','deep'][i%3],.034+.158*R(),-34);
    }
    for(let i=0;i<26;i++){
      const x=-150+i*62,y=bed(x),a=edge(x);
      const roll=Math.atan2(bed(x+84)-bed(x-84),168)/deg;
      s+=spot(x,y,259,210,'blue',.069*a,roll);
      s+=spot(x,y-65,216,75,'haze',.129*a,roll);
      s+=spot(x,y+63,197,83,'blue',.236*a,roll);
      s+=spot(x,y-5,219,51,'deep',.59*a,roll);
    }
    for(let i=0;i<99;i++){
      const x=R()*1450-142, y=bed(x)+norm()*43;
      const a=edge(x)*(.096+.26*R()), w=57+R()*130;
      const roll=Math.atan2(bed(x+54)-bed(x-54),108)/deg+8*norm();
      const [id,d,h]=[['blue',87,41],['ice',72,26],['iron',-78,40],['deep',-1,28],['haze',-43,18]][i%5];
      s+=spot(x,y+d,w,h*(.6+R()),id,a,roll);
    }
    // Mineral filaments follow the galactic plane. Taper both ends to a point.
    for(let i=0;i<218;i++){
      let x0=R()*1330-264, len=72+R()**2*437, a=R()*6, z=R()*6;
      let [col,off,w]=[['#fff0d0',-61,8],['#b1dce7',-49,5],['#7bc7dd',62,11],['#effdff',-57,2],['#eac798',-84,11],['#09223b',-11,25],['#052039',74,16]][i%7];
      let dy=off+norm()*(i%7===5?24:55),h=(.46+R())*w;
      let upper=[],lower=[],n=12+Math.round(len/16);
      for(let j=0;j<=n;j++){
        let u=j/n,x=x0+len*u,y=bed(x)+dy+8*sin(a+.026*x)+6*cos(z+x*.037)+6*norm();
        let k=sin(PI*u)*h*(.45+R());
        upper.push(Math.round(x)+' '+Math.round(y-k));lower.push(Math.round(x)+' '+Math.round(y+k));
      }
      s+=path('M'+upper.concat(lower.reverse()).join(' ')+'Z',col,edge(x0+len/2)*(.013+R()*.054));
    }
    // Dust sits beneath the large, separately animated stars. Keep the lyric
    // margin quiet and let the lower edge of the field drift out of the frame.
    const colors=[['#f4daa9',.54,.58],['#ffc579',.87,.66],['#dcfcff',.74,.56],['#fff1be',1.37,.76],['#89c6e3',.85,.42]];
    const groups=Array.from({length:58},()=>{
      const x=1146*R()-136;
      return [x,bed(x)+norm()*123,21+R()*53];
    });
    s+=flecks(5150,i=>{
      const r=R(),j=r<.48?0:r<.61?1:r<.8?2:r<.85?3:4;
      if(i<1200)return [R()*1550-125,R()*956-135,j];
      if(i<2500){
        let x=R()*1155-132;
        return [x,bed(x)+norm()*182,j];
      }
      let [x,y,k]=groups[i%groups.length],dx=norm()*k;
      return [x+dx,y-.57*dx+norm()*k*.44,j];
    },colors);
    for(let i=0;i<16;i++){
      let x=R()*823,y=bed(x)+norm()*161;
      s+=spot(x,y,16,16,'sand',.26);
      s+=spot(x,y,2.2,2.2,'cloud',.9);
    }
    return s+'</g></g>';
  }
  function coast(){
    const project=(lon,lat)=>{
      const d=(lon-91)*deg,b=lat*deg,h=.365;
      let x=cos(b)*sin(d),y=-cos(h)*sin(b)+sin(h)*cos(b)*cos(d),z=sin(h)*sin(b)+cos(h)*cos(b)*cos(d);
      let k=z<0?251/Math.hypot(x,y):251;
      return [k*x,k*y];
    };
    let lake=false,landmass='',water='';
    function land(points){
      let coords=points.split(' ').map(p=>p.split(',').map(Number));
      if(coords[0][0]<-25)return;
      let pts=coords.map(([x,y])=>project(x,y)),d='';
      for(let i=0;i<pts.length;i++){
        let [x,y]=pts[i],[a,b]=pts[(i+1)%pts.length],l=Math.hypot(a-x,b-y),n=Math.ceil(l/2.14),q=0;
        for(let j=0;j<n;j++){
          q=q*.68+(R()-.5)*2.31;
          d+=(d?' ':'M')+point(x+(a-x)*j/n+q*(b-y)/l,y+(b-y)*j/n-q*(a-x)/l);
        }
      }
      if(lake)water+=d+'Z';else landmass+=d+'Z';
    }
    // Geography shared with the feature render, in longitude and latitude.
   land('-10,36 -9,43 -2,43 -5,48 2,49 10,56 13,55 9,58 5,60 12,66 25,71 32,70 42,67 52,69 58,68 66,69 66,73 69,73 71,66 73,72 81,73 86,74 94,77 105,77 116,73 128,73 133,71 141,73 149,72 160,70 168,69 174,70 181,68 181,63 176,64 171,60 162,58 162,54 158,51 156,55 162,61 157,61 149,59 142,59 138,54 141,52 135,43 132,42 130,43 129,39 126,37 126,40 124,40 120,39 122,41 118,39 119,37 123,37 120,35 122,31 120,27 117,24 113,22 111,22 110,20 109,22 107,21 106,19 109,14 109,11 105,8 104,10 103,12 101,13 100,11 99,10 103,4 104,1 101,2 99,6 98,8 99,15 97,16 95,15 93,19 90,22 87,21 84,18 81,16 80,13 80,10 77,8 76,10 73,17 73,20 70,21 69,23 68,24 66,25 61,25 58,26 56,27 52,27 48,30 50,26 52,24 55,25 56,26 57,24 60,22 58,18 53,16 49,14 44,12 42,16 40,20 38,24 35,28 33,28 35,32 36,36 30,36 26,39 26,41 23,40 24,37 21,37 19,42 14,45 15,41 18,39 15,38 11,43 8,44 4,43 -1,39')
   land('-17,15 -16,25 -10,30 -6,36 6,37 11,37 12,33 20,30 25,32 32,31 35,25 39,16 43,12 51,12 49,7 43,1 41,-2 40,-11 36,-17 35,-22 31,-29 25,-34 18,-35 14,-30 12,-19 10,-10 9,3 6,5 -5,5 -10,7')
   land('48,-13 50,-12 49,-19 46,-25 44,-24 44,-18')
   land('113,-22 116,-20 121,-18 122,-15 125,-14 128,-15 132,-11 136,-12 136,-15 141,-17 143,-11 146,-17 151,-22 154,-28 151,-35 147,-39 142,-38 137,-34 134,-32 129,-31 124,-33 116,-35 114,-30')
   for(let p of ['144,-40 148,-41 146,-44','80,10 82,7 80,6','109,19 110,20 111,18 109,18','120,22 122,25 121,22','95,6 100,4 105,-2 106,-6 102,-4 99,0','105,-6 115,-8 114,-9 110,-8','109,2 114,4 117,7 119,5 117,1 116,-4 111,-3','119,-5 120,1 124,2 121,0 123,-4 121,-2 120,-6','130,-1 134,-1 135,-3 138,-2 145,-5 151,-10 142,-8 139,-9 136,-5 132,-4','125,39 127,41 130,37 129,35 126,34','129,34 130,31 132,33 135,34 140,35 142,40 140,42 139,38 136,36','141,42 142,45 146,44 144,42','141,46 143,54 145,50 143,46','119,18 122,19 123,13 121,14','123,11 127,8 126,6 122,7','167,-45 173,-41 172,-44 167,-47','173,-41 176,-37 178,-38','-8,50 -5,58 0,53','-180,66 -165,65 -152,70 -140,69 -126,61 -117,57 -123,49 -126,43 -116,31 -108,23 -94,17 -80,9 -89,14 -94,22 -82,29 -80,24 -78,35 -70,42 -54,51 -60,56 -72,63 -90,65 -100,73 -124,74 -158,71 -180,69','-81,9 -69,12 -52,4 -34,-7 -44,-23 -56,-35 -68,-55 -74,-40 -72,-15 -82,-5'])land(p);
   lake=true;for(let p of ['47,47 50,48 54,45 52,40 53,37 50,37 49,42','28,41 32,45 37,45 41,42 37,41','104,52 110,56 108,53','16,58 23,64 25,60 30,60 21,55'])land(p);

    defs+='<path id="cosmShore" d="'+landmass+'"/>';
    defs+='<clipPath id="cosmInterior"><use href="#cosmShore"/></clipPath>';
    let s='';
    for(let [w,col,a] of [[12,'#77c4b4',.14],[5,'#9ddeb5',.22],[1.6,'#fae1a0',.63]]){
      s+='<use href="#cosmShore" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linejoin="round" opacity="'+a+'"/>';
    }
    s+='<use href="#cosmShore" fill="'+fill('Land')+'"/><g clip-path="url(#cosmInterior)">';
    const base=[[-136,-80,112,95,'sand'],[41,-123,104,104,'sage'],[-35,-59,88,68,'sand'],[-107,-47,66,72,'sand'],[-34,25,112,51,'sage'],[-192,-59,117,83,'sand'],[107,165,95,63,'sand'],[83,-75,103,47,'sage'],[7,-12,51,27,'sage'],[50,7,70,36,'sky'],[-86,-14,55,38,'sage']];
    for(let [x,y,w,h,id] of base)s+=spot(x,y,w,h,id,.56,-18);
    for(let i=0;i<150;i++){
      const w=3+R()**2*32;
      s+=path(stone(R()*490-245,R()*438-219,w,w*(.33+.49*R()),R()-.5),['#1d5842','#f6d191','#346958','#d6c88b','#285b4d'][i%5],.05+.12*R());
    }
    s+=flecks(1053,i=>[R()*496-248,448*R()-228,i%3,R()*2,.34*norm()],[['#dcd896',2.8,.2],['#244f48',1.82,.19],['#ebd697',1.24,.27]]);
    return s+'</g><use href="#cosmShore" fill="none" stroke="#334732" stroke-width="1.2" opacity=".34"/>'+path(water,'#2c5865');
  }
  function surface(){
    defs+=linear('Sea',[[0,'8bb2ad'],[.38,'417e86'],[.78,'215574'],[1,'113953']]);
    defs+=linear('Land',[[0,'739e94'],[.19,'749e81'],[.39,'a8ad79'],[.57,'86a478'],[1,'c6a361']],'x1="0%" y1="0%" x2="5%" y2="100%"');
    let s='<g id="spaceEarth">'+rect(508,508,fill('Sea'))+'<g transform="translate(254 254)">';
    for(let j=0;j<73;j++){
      let x=R()*502-251,y=R()*500-250,w=29+R()*87;
      s+=spot(x,y,w,w*(.16+R()*.36),['sea','sky','deep'][j%3],.06+.21*R(),norm()*12);
    }
    s+=coast();
    // These elliptical cloud decks are clipped by the limb along with the
    // continents, keeping their perspective fixed during axial rotation.
    for(let [x0,y0,breadth] of [[-121,-143,87],[34,-138,59],[157,-126,44],[-142,-57,67],[178,-41,51],[203,16,45],[96,66,41],[-41,98,62],[-171,111,73],[-113,149,65],[5,160,58],[65,205,78],[-166,17,38],[60,-67,40]]){
      let dir=.105*norm(),sweep=norm()*15;
      for(let j=0;j<9;j++){
        let delta=norm()*breadth,x=x0+delta,y=y0+delta*dir+sweep*sin(.016*delta)+norm()*12-.00065*(x*x-x0*x0);
        if(x*x+y*y>270**2)continue;
        let w=13+R()*breadth,h=1+R()*10,ang=dir+sweep*.016*cos(.016*delta)-.0013*x;
        s+=spot(x,y,w,h*1.74,'cloud',.08+.125*R(),ang/deg);
        s+=path(stone(x,y,w*.75,h*.75,ang,30,.7),'#fffff5',.04+.102*R());
      }
    }
    for(let [x,y,k] of [[132,62,.76],[-86,155,.93]]){
      for(let j=0;j<8;j++){
        let d='';
        for(let i=0;i<32;i++){
          let a=i*.126+3.13*j+.13*norm(),r=(1.6+i*.8+norm()*2)*k;
          d+=(i?' ':'M')+point(x+r*cos(a),y+.47*r*sin(a));
        }
        s+=stroke(d,'#ebf4ed',.71+.82*R(),.26);
      }
    }
    return s+'</g></g>';
  }
  function lunar(){
    defs+=linear('Luna',[[0,'fff9e9'],[.25,'faf1dc'],[.73,'f2dfbe'],[1,'e8cb99']]);
    let s='<g id="spaceMoon">'+rect(128,128,fill('Luna'));
    // Near-side maria. Discrete rims are warmer than the deposits inside.
    for(let [x,y,w,h,ang] of [[35,23,23,4,-.34],[27,47,12,20,-.1],[22,64,9,15,-.35],[45,36,17,13,-.42],[47,65,9,7,0],[38,73,7,6,.2],[32,80,6,8,-.4],[72,40,10,10,-.5],[85,55,12,9,.24],[107,46,5,7,-.35],[101,67,9,11,.5],[88,72,6,5,.5],[9,49,4,14,.27]]){
      s+=spot(x,y,w*1.69,h*1.56,'maria',.19,ang/deg);
      for(let i=0;i<3;i++)s+=path(stone(x+norm(),y+norm(),w*(.81+.32*R()),h*(.87+.3*R()),ang,34,.46),'#81634c',.083);
    }
    for(let i=0;i<72;i++){
      let x=R()*122+3,y=R()*122+3,r=R()**2*5;
      s+=path(stone(x,y,r,r*(.42+.56*R()),3.1*R(),15,.5),i%3?'#fffef1':'#977551',.11+.17*R());
    }
    for(let [x,y,k] of [[54,99,2.73],[41,53,3.36],[85,84,1.2],[24,48,1.24],[50,58,1.18],[91,101,1.38],[63,110,1.5],[32,95,1.4],[90,42,1.9]]){
      s+=spot(x,y,k*2,k*1.7,'crater',.36);
      s+=stroke(stone(x,y,k,k*.82,.12,21,.12),'#fffaf1',.57,.8);
      s+=spot(x-.5,y-.2,k*.91,k*.74,'cloud',.78);
      if(k>2){
        s+=flecks(31,i=>{
          let a=R()*TAU,w=R()**2*37;
          return [x,y,0,w*cos(a),w*sin(a)];
        },[['#fff9ec',.61,.45]]);
      }
    }
    s+=flecks(570,i=>[R()*128,R()*128,i%3],[['#927254',.52,.31],['#fffce7',1.1,.58],['#a48155',.72,.22]]);
    return s+'</g>';
  }
  function light(){
    let s='';
    for(let [id,depth] of [['earth',.85],['moon',.5]]){
      defs+=radial(id+'Edge',[[0,'fff2cc',.15*depth],[.35,'d1fcff',.015],[.61,'0c2b4a',.019],[.83,'061932',.325*depth],[1,'031329',.62*depth]],'cx=".34" cy=".33" r=".73"');
      defs+=radial(id+'Air',[[0,'efffff',0],[.92,'ddf7ff',0],[.98,'c1e9f6',.08],[1,'b5e4f4',.43]]);
      s+='<g id="'+id+'Light">'+rect(200,200,fill(id+'Edge'))+rect(200,200,fill(id+'Air'))+'</g>';
    }
    return s;
  }
  const content=galaxy()+surface()+lunar()+light();
  return defs+content;
}

// Vector equivalent of the moving wash. Sample iso-contours, not pixels.
// At the first reveal the centre is held back. In the finale the aperture grows
// outwards from the exchanged rings and follows the sheet's rotation.
function tint(t,fn){
 if(t>=130.5||t>=111.1&&t<=114.4){fn();return}
 const mask='nightTransition';let shapes='';
 const ptAt=(x,y,a,r)=>pt(x+r*cos(a),y+r*sin(a));
 const bands=12;
 for(let i=0;i<bands;i++){
   let b=(i+.5)/bands, d='',opacity=1/(bands-i);
   if(t<111.1){
     const q=clamp((t-109.3)/1.8);
     opacity*=S(.005,.285,q);
     for(let outer of [true,false]){
       for(let j=0;j<116;j++){
         let a=TAU*j/116,h=S(-.3,1,cos(a+.185)),m=24*sin(4*a-.4)+15*cos(7*a+1.6)+8*sin(9*a+.8);
         let r=outer?266+764*S(.331-.115*h,.99-.153*h,q)+m*.85+61-122*b:
                  251-344*S(.025+.142*h,.602+.044*h,q)+m*.63-54+103*b;
         d+=(j?'L':'M')+ptAt(592,357,a,Math.max(.001,r))
       }
       d+='Z'
     }
   }else if(t<120){
     const q=S(114.4,116.3,t);
     d='M-8 -8H1288';
     for(let x=1288;x>=-8;x-=12){
       const a=x*.00636+q*.44;
       d+='L'+pt(x,895-1104*q+52*cos(a+.91)+22.4*sin(2.23*a-.73)+13*sin(3.65*a+.04)+97-196*b)
     }
     d+='Z'
   }else{
     const u=clamp((t-128.6)/1.9);
     opacity*=S(0,.22,u);
     for(let j=0;j<136;j++){
       const a=TAU*j/136, base=990*(.49*u+.51*smooth(u))+88-176*b;
       let r=base;
       for(let k=0;k<3;k++){
          let f=a-u*.68+.0026*r;
          r=base+(56*sin(3*f-.29)+19*cos(5*f+.06)+13*sin(8*f+.32))*S(0,280,r)
       }
       d+=(j?'L':'M')+ptAt(570,358,a,Math.max(.001,r))
     }
     d+='Z'
   }
   shapes+='<path fill="white" fill-rule="evenodd" opacity="'+precise(opacity)+'" d="'+d+'"/>'
 }
 c.defs+='<mask id="'+mask+'" maskUnits="userSpaceOnUse" x="0" y="0" width="1280" height="720"><g filter="url(#cloudEdge)">'+shapes+'</g></mask>';
 c.data+='<g mask="url(#'+mask+')">';c.main=false;fn();c.main=true;c.data+='</g>'
}
function prepare(){
 if(slate)return;
 slate=plate('spaceSky',1560,956);earth=orbitalEarth=plate('spaceEarth',508,508);
 moon=plate('spaceMoon',128,128);earthShade=plate('earthLight',200,200);moonShade=plate('moonLight',200,200);
 const golden=['#fff4cc','#daedfe','#ebd098','#97dada'];
 drifting=Array.from({length:183},(_,i)=>{
   const x=R()*1170-160,y=579-.75*x+.000141*x*x+56*cos(x*.0069-.93)+(R()+R()-1)*219;
   return [x,y,.28+.94*R()**2,R(),R()*TAU,golden[i%4]]
 });
 stars=Array.from({length:142},(_,j)=>{
   let x=R()*1360-40,y=R()*800-40;
   return [x,y,(j<16?3.5+R()*4.05:j<62?1.45+R()*2.42:.85+R()*.81),j<16?.35+R()*3.97:R()**2*2.9,R()*TAU,R()]
 });
 for(let [x,y,d] of [[148,313,1.02],[81,518,1.55],[421,99,3.11],[866,127,2.33],[268,506,2.92],[280,204,.58],[752,604,3.72],[933,365,1.95],[553,658,4.03]]){
    stars.push([x,y,6.6+R()*2.28,d,R()*TAU,R()])
 }
}

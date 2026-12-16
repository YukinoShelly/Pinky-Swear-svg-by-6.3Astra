function proof(time){
 let t=handTime(time),cam=voyage.camera(t),P=station(cam),z=cam[2],pen=voyage.nib(t);
 paperField(cam);
 if(typeof distances==='function')distances(t,P,cam);
 inkGarden(t,P,cam);
 if(t<111.13){
  if(t>=21.8&&t<48.83)dayPaint(t,P);
  if(t<34.5)titleInk.draw(t,P,z);
  if(t>22.04&&t<27.6)inkGarden.birds(t,P);
  if(t>=25.13&&t<29.82)inkGarden.lanternTale(t,P);
  if(t>23.29&&t<31.8)riverVerse(t,P);
  if(t>43.8&&t<65.13)duo.draw(t,tr(P,WX,BASE),z);
  if(t>59.3&&t<101.96)wayPaint(t,tr(P,WAY,BASE),false,cam.river);
  if(t>94.05){
   let A=tr(P,CUT,BASE);
   if(t<106.87)thread.paint(t,(x,y)=>A(...Atlas.bend(x,y)),z);
   else Atlas.flatten(A,z,false,t)
  }
 }
 if(t>=115.55&&t<130.53)second.draw(t,P,z);
 if(t<107.56||(t>=115.64&&t<127.72)){
  let a=t<110?1-S(106.53,107.45,t):S(115.64,116.08,t)*(1-S(127.53,127.72,t));
  wrist(t,P(...pen),pScale(P,...pen),a)
 }
 if((t>=109.3&&t<116.31)||t>=128.6)celestial(t);
 if(time>=138.4)alp(S(138.4,139.91,time),()=>{c.fillStyle='#080d14';c.fillRect(0,0,1280,720)})
}

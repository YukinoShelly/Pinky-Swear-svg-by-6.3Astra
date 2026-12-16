/* Numerical camera and ink checks in 1280 × 720 design units. For each
   join compare consecutive 30 fps frames on opposite sides. The optional
   ink intercepts are computed on actual centreline segments at the left
   frame boundary. No edge is reported when the line is wholly in frame. */
function verifySeamContinuity(dump=false){
 const report=[];
 function state(time){
   let t=handTime(time),cam=voyage.camera(t),P=station(cam),pen=P(...voyage.nib(t)),left=[null,null];
   function sample(i,pts){
    let prev=null;
    for(let item of pts){
     let p=P(...item);
     if(prev&&(prev[0]>0)!==(p[0]>0)){
      let v=mix(prev[1],p[1],prev[0]/(prev[0]-p[0]));
      if(v>=0&&v<=720)left[i]=v
     }
     prev=p
    }
   }
   const offset=(pts,dx=0,dy=0)=>pts.map(([x,y])=>[x+dx,y+dy]);
   if(t<23){sample(0,titleInk.relay.pts);sample(1,titleInk.exit.pts)}
   if(t>43&&t<47){
    for(let s of daySheet.tracks)sample(0,densify(s.r.pts));
    for(let j=0;j<2;j++)sample(j,samples(430,k=>{let x=mix(j?-160:0,duo.posX(t,j),k);return[WX+x,BASE+duo.Y(x,j)]}))
   }
   if(t>60&&t<66){
    for(let j=0;j<2;j++){
      const side=j?-1:1;
      sample(j,offset(V.curve([4600-49*side,side*82],[4812,side*82,4890,side*63,4996,side*33],[5118,side*6,5168,side*9,5275,side*9]),WX,BASE));
      sample(j,offset((j?wayArt.B:wayArt.A).filter(v=>v[2]<=t),WAY,BASE))
    }
   }
   if(t>94&&t<99){
     sample(0,offset(wayArt.A.filter(p=>p[2]<=t),WAY,BASE));
     if(t>95.55)sample(0,offset(thread.part.pts,CUT,BASE));
     sample(1,offset(samples(201,k=>{let x=494+k*(1990-494)/200;return Atlas.bend(x,thread.h(x))}),CUT,BASE))
   }
   if(t>126)for(let i=0;i<2;i++)sample(i,second.rise[i].pts);
   return {pen,left,cam}
 }
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const q=x=>x==null?null:+x.toFixed(5);
 for(let mark of joins){
   let k=Math.ceil(mark*30-1e-8);
   const first=state((k-1)/30),last=state(k/30);
   let d=dist(first.pen,last.pen);
   let edges=first.left.map((v,i)=>v===null&&last.left[i]===null?null:v===null||last.left[i]===null?Infinity:Math.abs(last.left[i]-v));
   let X=first.cam,Y=last.cam;
   let ca=dist(X,Y)*X[2],fr=dist(X.slice(3),Y.slice(3)),lens=Math.abs(X[2]-Y[2])*640,ang=Math.abs(X[5]-Y[5])*640;
   let worst=Math.max(d,ca,fr,lens,ang,...edges);
   report.push({seconds:mark,frames:[k-1,k],tip:q(d),redLeft:q(edges[0]),blackLeft:q(edges[1]),cam:q(ca),view:q(fr),lens:q(lens),roll:q(ang),max:q(worst)});
 }
 if(dump)console.log(JSON.stringify(report));
 let fail=report.filter(p=>p.max>=1||!Number.isFinite(p.max));
 if(fail.length)throw Error('Seam discontinuity '+JSON.stringify(fail));
 return report
}

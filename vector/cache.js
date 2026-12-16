// Reuse whole brush drawings, not sampled frames. Coordinates are local
// to the motif. Each instance has its own scale, parallax and opacity.
const motifs=new Map();
function stamp(key,x,y,k,fn,rotation=0){
  let sheet=motifs.get(key);
  if(!sheet){
    const save=c;
    sheet=new Plot(1600,1200);
    try {
      c=sheet;c.translate(800,600);fn()
    } finally { c=save }
    motifs.set(key,sheet)
  }
  c.save();c.translate(x,y);if(rotation)c.rotate(rotation);c.scale(k,k);
  c.place(sheet,-800,-600);c.restore()
}
// Roof lighting and bridge lamps retain a smoothly varying brightness.
function hill(x,y,k,j,pal,opacity=1){
  stamp('ridge'+[j,pal,opacity],x,y,k,()=>drawHill(0,0,1,j,pal,opacity))
}
function bank(x,y,k,light=0,pagoda=true){
  let unlit='houses'+pagoda;
  stamp(unlit,x,y,k,()=>drawBank(0,0,1,0,pagoda));
  if(light>0)alp(light,()=>stamp(unlit+'lit',x,y,k,()=>drawBank(0,0,1,1,pagoda)))
}
function spray(x,y,k,side){
  stamp('spring'+side,x,y,k,()=>drawSpray(0,0,1,side,0))
}
function bridge(x,y,k,light=0){
  stamp('bridge',x,y,k,()=>drawBridge(0,0,1,0));
  if(light>0)alp(light,()=>stamp('bridgeGold',x,y,k,()=>drawBridge(0,0,1,1)))
}

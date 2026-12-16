// Standalone document transport. When opened as an image, the script is
// inactive and the script-free orbit in the first group remains animated.
const movie=document.documentElement, totalFrames=4199, fps=30, runtime=totalFrames/fps;
const secondAt=n=>Math.max(0,Math.min(totalFrames-1,n))/fps;
let played=0, start=performance.now(), running=false, captions=true, previous=-1, handle=0;
function frame(time,force=false){
 const n=Math.min(totalFrames-1,Math.max(0,Math.floor(time*fps+1e-7)));
 if(n===previous&&!force)return;
 previous=n;proof(n/fps);if(captions)typography(n/fps);c.finish();
 movie.setAttribute('data-frame',String(n))
}
function tick(now){
 if(!running)return;
 played=Math.max(0,(now-start)/1000)%runtime;
 frame(played);handle=requestAnimationFrame(tick)
}
function play(){
 if(running)return;
 start=performance.now()-played*1000;running=true;handle=requestAnimationFrame(tick)
}
function pause(){running=false;cancelAnimationFrame(handle)}
function seek(t){played=secondAt(Math.round(t*fps));start=performance.now()-played*1000;frame(played,true)}
function toggle(){running?pause():play()}
function lyrics(value){captions=!!value;frame(played,true)}
function loadFrame(){
 const q=new URLSearchParams(location.hash.slice(1));
 captions=q.get('lyrics')!=='0';pause();seek(Number(q.get('t'))||0);
 if(q.get('pause')!=='1')play()
}
movie.addEventListener('click',toggle);
addEventListener('hashchange',loadFrame);
addEventListener('keydown',e=>{
 switch(e.key.toLowerCase()){
   case ' ':case 'k':toggle();break;
   case 'l':lyrics(!captions);break;
   case ',':case '.':pause();seek(secondAt(previous+(e.key==='.'?1:-1)));break;
   case 'arrowright':case 'arrowleft':seek(played+(e.key==='ArrowRight'?5:-5));break;
   case 'home':seek(0);break;
   case 'end':seek(128.6);break;
   default:return
 }
 e.preventDefault()
});
window.inkVow={play,pause,seek,lyrics,get currentTime(){return played},duration:runtime};
loadFrame();
byId('fallback').remove();

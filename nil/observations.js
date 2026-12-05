'use strict';
const NIL_VIEWER=(()=>{
 function bind(view,image,out){
  let z=1,x=0,y=0,pinch=null,previous=null,frame=0,lastPosition=null;
  const fingers=new Map(),scale=()=>Math.min(4,Math.max(1,z));
  const cap=(n,lim)=>Math.min(lim,Math.max(-lim,n));
  function draw(){
   if(frame){cancelAnimationFrame(frame);frame=0;}
   if(!view.isConnected)return;
   z=scale();
   x=cap(x,Math.max(0,(image.offsetWidth*z-view.clientWidth)/2));
   y=cap(y,Math.max(0,(image.offsetHeight*z-view.clientHeight)/2));
   if(!lastPosition||lastPosition.x!==x||lastPosition.y!==y||lastPosition.z!==z){
    image.style.setProperty('--x',x+'px');image.style.setProperty('--y',y+'px');image.style.setProperty('--z',z);lastPosition={x,y,z};
   }
   const label=Math.round(z*100)+' %';if(out.textContent!==label)out.textContent=label;view.classList.toggle('zoomed',z>1);
  }
  function queueDraw(){if(!frame)frame=requestAnimationFrame(draw);}
  function fit(){z=1;x=0;y=0;draw();}
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  view.addEventListener('pointerdown',e=>{
   if(e.button!==0||fingers.size===2)return;
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,moved:false});view.setPointerCapture(e.pointerId);
   if(fingers.size===2){
    const [a,b]=[...fingers.values()];a.moved=b.moved=true;
    pinch={scale:z,distance:Math.max(1,dist(a,b))};previous=null;
   }
  });
  view.addEventListener('pointermove',e=>{
   const p=fingers.get(e.pointerId);if(!p)return;
   const dx=e.clientX-p.x,dy=e.clientY-p.y;
   p.x=e.clientX;p.y=e.clientY;p.moved=p.moved||Math.hypot(dx,dy)>3;
   if(pinch&&fingers.size===2){z=pinch.scale*dist(...fingers.values())/pinch.distance;z=scale();queueDraw();return;}
   if(z>1){x+=dx;y+=dy;queueDraw();}
  });
  function release(e,allow){
   const f=fingers.get(e.pointerId);if(!f)return;
   if(frame)draw();
   fingers.delete(e.pointerId);pinch=null;
   if(view.hasPointerCapture(e.pointerId))view.releasePointerCapture(e.pointerId);
   if(!allow||f.moved)return;
   const now=Date.now();
   if(previous&&now-previous.time<350&&dist(f,previous)<35){z=z>1?1:2.4;draw();previous=null;}
   else previous={time:now,x:f.x,y:f.y};
  }
  view.addEventListener('pointerup',e=>release(e,true));
  for(const event of ['pointercancel','lostpointercapture'])view.addEventListener(event,e=>release(e,false));
  view.addEventListener('wheel',e=>{e.preventDefault();z*=e.deltaY<0?1.17:1/1.17;z=scale();queueDraw();},{passive:false});
  view.addEventListener('keydown',e=>{const vectors={ArrowLeft:[36,0],ArrowRight:[-36,0],ArrowUp:[0,36],ArrowDown:[0,-36]};if(vectors[e.key]){e.preventDefault();x+=vectors[e.key][0];y+=vectors[e.key][1];draw();}});
  image.addEventListener('load',fit);fit();
  return {fit,zoom:factor=>{z*=factor;draw();}};
 }
 return {bind};
})();

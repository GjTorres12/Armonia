// Page swipes should not steal scrolling from an overflowing chord/lyric line.
export function bindPageSwipe(sheet,turn){
 if(!sheet)return;
 let start=null;
 const cancel=()=>{start=null};
 sheet.addEventListener('touchstart',event=>{
  if(event.touches.length!==1){cancel();return}
  const target=event.target;
  const row=target?.closest?.('.read-line,.live-line');
  if(target?.closest?.('button,a,input,select,textarea')||(row&&row.scrollWidth>row.clientWidth+1)){cancel();return}
  const touch=event.touches[0];
  start={id:touch.identifier,x:touch.clientX,y:touch.clientY};
 },{passive:true});
 sheet.addEventListener('touchcancel',cancel,{passive:true});
 sheet.addEventListener('touchend',event=>{
  const from=start;cancel();
  if(!from||event.touches.length)return;
  const end=Array.from(event.changedTouches).find(touch=>touch.identifier===from.id);
  if(!end)return;
  const dx=end.clientX-from.x,dy=end.clientY-from.y;
  if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.4)turn(dx<0?1:-1);
 },{passive:true});
}

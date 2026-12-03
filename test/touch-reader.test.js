import test from 'node:test';
import assert from 'node:assert/strict';
import {bindPageSwipe} from '../src/touch-reader.js';

function setup({overflow=false,interactive=false}={}){
 const events={},turns=[];
 const target={closest(selector){
  if(selector.startsWith('button'))return interactive?{}:null;
  return {clientWidth:300,scrollWidth:overflow?500:300};
 }};
 bindPageSwipe({addEventListener(name,fn){events[name]=fn}},step=>turns.push(step));
 const touch=(identifier,clientX,clientY)=>({identifier,clientX,clientY});
 return {turns,start:(x=140,y=120)=>events.touchstart({target,touches:[touch(1,x,y)]}),
  end:(x=40,y=122,id=1)=>events.touchend({touches:[],changedTouches:[touch(id,x,y)]}),
  multitouch:()=>events.touchstart({target,touches:[touch(1,140,120),touch(2,150,110)]}),
  cancel:()=>events.touchcancel()};
}
test('an intentional horizontal swipe turns the song page in either direction',()=>{
 const s=setup();
 s.start();s.end();s.start(40,120);s.end(150,122);
 assert.deepEqual(s.turns,[1,-1]);
});
test('long lyrics, controls, vertical scroll and cancelled gestures do not turn pages',()=>{
 for(const config of [{overflow:true},{interactive:true}]){
  const s=setup(config);s.start();s.end();assert.deepEqual(s.turns,[]);
 }
 const s=setup();s.start();s.end(90,280);s.start();s.cancel();s.end();s.start();s.multitouch();s.end();s.start();s.end(40,122,2);
 assert.deepEqual(s.turns,[]);
});

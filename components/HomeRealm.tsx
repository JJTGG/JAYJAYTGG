"use client";
import { useEffect, useRef, useState } from "react";
import { createHomeScene, type Camera } from "../lib/realm/home-scene";

export default function HomeRealm() {
  const canvas=useRef<HTMLCanvasElement>(null);
  const destination=useRef<Camera>({angle:-.18,approach:0});
  const redraw=useRef<()=>void>(()=>{});
  const [ready,setReady]=useState(false);
  const [approached,setApproached]=useState(false);
  useEffect(()=>{
    const el=canvas.current!;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const system=matchMedia("(prefers-color-scheme: dark)");
    const forced=matchMedia("(forced-colors: active)");
    let frame=0, disposed=false,scene:ReturnType<typeof createHomeScene>|undefined;
    let current:Camera={angle:-.18,approach:0};
    function dark(){const theme=document.documentElement.dataset.theme;return theme==="dark"||(theme!=="light"&&system.matches);}
    function stop(){cancelAnimationFrame(frame);frame=0;}
    function draw(){
      frame=0;if(disposed||!scene||document.hidden||forced.matches)return;
      const target=destination.current;
      const factor=motion.matches?1:.15;
      current={angle:current.angle+(target.angle-current.angle)*factor,approach:current.approach+(target.approach-current.approach)*factor};
      const moving=Math.abs(current.angle-target.angle)+Math.abs(current.approach-target.approach)>.002;
      if(!moving) current={...target};
      scene.render(current,dark());
      if(moving)frame=requestAnimationFrame(draw);
    }
    function schedule(){if(!frame&&!disposed)frame=requestAnimationFrame(draw);}
    redraw.current=schedule;
    function init(){
      if(disposed||forced.matches)return;
      try{scene=createHomeScene(el);scene.render(current,dark());setReady(true);
        if(!motion.matches){current.approach=-.38;schedule();}
      }catch{scene?.dispose();scene=undefined;setReady(false);}
    }
    function lost(event:Event){event.preventDefault();stop();scene?.dispose();scene=undefined;setReady(false);}
    function restore(){init();}
    function onForced(){if(forced.matches){stop();scene?.dispose();scene=undefined;setReady(false);}else if(!scene)init();}
    const observer=new ResizeObserver(schedule);observer.observe(el);
    el.addEventListener("webglcontextlost",lost);el.addEventListener("webglcontextrestored",restore);
    window.addEventListener("jayjaytgg:theme-change",schedule);document.addEventListener("visibilitychange",schedule);
    motion.addEventListener("change",schedule);system.addEventListener("change",schedule);forced.addEventListener("change",onForced);
    init();
    return()=>{disposed=true;stop();observer.disconnect();scene?.dispose();redraw.current=()=>{};
      el.removeEventListener("webglcontextlost",lost);el.removeEventListener("webglcontextrestored",restore);
      window.removeEventListener("jayjaytgg:theme-change",schedule);document.removeEventListener("visibilitychange",schedule);
      motion.removeEventListener("change",schedule);system.removeEventListener("change",schedule);forced.removeEventListener("change",onForced);
    };
  },[]);
  function turn(delta:number){destination.current.angle=Math.max(-.67,Math.min(.60,destination.current.angle+delta));redraw.current();}
  function toggle(){const next=!approached;destination.current.approach=next?1:0;setApproached(next);redraw.current();}
  function reset(){destination.current={angle:-.18,approach:0};setApproached(false);redraw.current();}
  return <div className="realm-environment" data-rendering={ready?"live":"fallback"}>
    <div className="realm-poster" aria-hidden="true"/>
    <canvas ref={canvas} className="realm-canvas" aria-hidden="true"/>
    {ready && <div className="realm-controls" aria-label="Architectural viewpoint" role="group">
      <button type="button" onClick={()=>turn(-.18)} aria-label="Turn view left">←</button>
      <button type="button" onClick={toggle} aria-pressed={approached}>{approached?"Step back":"Approach"}</button>
      <button type="button" onClick={()=>turn(.18)} aria-label="Turn view right">→</button>
      <button type="button" onClick={reset}>Reset view</button>
    </div>}
  </div>;
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { paintAnimeWorld } from "../lib/realm/anime-world";

export default function AnimeRealm() {
  const stage=useRef<HTMLElement>(null);
  const canvas=useRef<HTMLCanvasElement>(null);
  const pauseRef=useRef(false);
  const refresh=useRef<()=>void>(()=>{});
  const [ready,setReady]=useState(false);
  const [paused,setPaused]=useState(false);
  const [reduced,setReduced]=useState(false);

  useEffect(()=>{
    const element=stage.current!,surface=canvas.current!;
    const context=surface.getContext("2d",{alpha:false});
    if(!context)return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const system=matchMedia("(prefers-color-scheme: dark)");
    const contrast=matchMedia("(forced-colors: active)");
    let frame=0, stopped=false, visible=true, elapsed=0,last=0, lastPaint=0;
    let px=0,py=0,tx=0,ty=0,progress=0,paintedProgress=0;
    const isDark=()=>{const theme=document.documentElement.dataset.theme;return theme==="dark"||(theme!=="light"&&system.matches);};
    function cancel(){cancelAnimationFrame(frame);frame=0;last=0;}
    function canAnimate(){return visible&&!document.hidden&&!motion.matches&&!pauseRef.current&&!contrast.matches;}
    function draw(now:number,force=false){
      if(stopped||contrast.matches)return;
      const rect=surface.getBoundingClientRect();if(!rect.width||!rect.height)return;
      const dpr=Math.min(devicePixelRatio||1,rect.width<700?1.25:1.5,Math.sqrt(1600000/(rect.width*rect.height)));
      const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
      if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h;}
      const running=canAnimate();
      if(running&&last){elapsed+=Math.min((now-last)/1000,.08);}last=running?now:0;
      if(motion.matches){px=0;py=0;paintedProgress=0;}
      else if(running){px+=(tx-px)*.08;py+=(ty-py)*.08;paintedProgress=progress;}
      if(!force&&now-lastPaint<1000/30)return;
      lastPaint=now;
      // A small approach on arrival; subsequent movement belongs to the world itself.
      const arrival=motion.matches?1:1-Math.pow(1-Math.min(elapsed/2.6,1),3);
      paintAnimeWorld(context!,{time:motion.matches?0:elapsed,dark:isDark(),width:w,height:h,pointerX:px,pointerY:py,progress:paintedProgress,arrival});
    }
    function tick(now:number){
      frame=0;if(!canAnimate())return;
      try{draw(now);frame=requestAnimationFrame(tick);}
      catch{cancel();setReady(false);}
    }
    function sync(){
      cancel();
      if(contrast.matches){setReady(false);return;}
      try{draw(performance.now(),true);setReady(true);}catch{setReady(false);return;}
      if(canAnimate())frame=requestAnimationFrame(tick);
    }
    function onMotion(){setReduced(motion.matches);sync();}
    function contextLost(event:Event){event.preventDefault();cancel();setReady(false);}
    function onScroll(){const r=element.getBoundingClientRect();progress=Math.max(0,Math.min(1,-r.top/r.height));}
    function onPointer(e:PointerEvent){
      if(e.pointerType!=="mouse")return;
      const r=element.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;
    }
    function leave(){tx=0;ty=0;}
    const resize=new ResizeObserver(sync);resize.observe(element);
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0});observer.observe(element);
    surface.addEventListener("contextlost",contextLost);surface.addEventListener("contextrestored",sync);
    element.addEventListener("pointermove",onPointer);element.addEventListener("pointerleave",leave);
    document.addEventListener("visibilitychange",sync);window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("jayjaytgg:theme-change",sync);motion.addEventListener("change",onMotion);system.addEventListener("change",sync);contrast.addEventListener("change",sync);
    refresh.current=sync;onMotion();onScroll();
    return()=>{stopped=true;cancel();resize.disconnect();observer.disconnect();refresh.current=()=>{};
      surface.removeEventListener("contextlost",contextLost);surface.removeEventListener("contextrestored",sync);
      element.removeEventListener("pointermove",onPointer);element.removeEventListener("pointerleave",leave);
      document.removeEventListener("visibilitychange",sync);window.removeEventListener("scroll",onScroll);
      window.removeEventListener("jayjaytgg:theme-change",sync);motion.removeEventListener("change",onMotion);system.removeEventListener("change",sync);contrast.removeEventListener("change",sync);
    };
  },[]);

  function toggleMotion(){
    pauseRef.current=!pauseRef.current;setPaused(pauseRef.current);refresh.current();
  }

  return <section ref={stage} className="anime-realm" aria-label="Home — an evolving digital realm" data-rendering={ready?"live":"fallback"}>
    <div className="anime-realm-fallback" aria-hidden="true" />
    <canvas className="anime-realm-canvas" ref={canvas} aria-hidden="true"/>
    <div className="anime-realm-vignette" aria-hidden="true"/>
    <div className="anime-realm-content">
      <div className="anime-identity">
        <p className="anime-kicker">Independent software development</p>
        <h1>JAYJAYTGG<span>.</span></h1>
        <p className="anime-lead">I build software.<br/>I explore ideas.</p>
      </div>
      <div className="anime-realm-bottom">
        <div className="anime-realm-description">
          <p>My work spans products, technical systems, developer tools and experiments.</p>
          <Link className="anime-primary-action" href="/work">Explore my work <span aria-hidden="true">↗</span></Link>
        </div>
        <nav aria-label="Explore the realm" className="anime-destinations">
          <Link href="/open-source">Open source <span aria-hidden="true">→</span></Link>
          <Link href="#selected-work">Selected work <span aria-hidden="true">↓</span></Link>
        </nav>
      </div>
    </div>
    {ready&&!reduced&&<button className="anime-motion-control" type="button" onClick={toggleMotion} aria-pressed={paused}>{paused?"Resume motion":"Pause motion"}</button>}
  </section>;
}

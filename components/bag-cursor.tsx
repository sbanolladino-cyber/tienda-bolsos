"use client";
import { useEffect, useRef } from "react";
export default function BagCursor() {
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(window.location.pathname.startsWith("/admin")) return;
  if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.documentElement.classList.add("bag-cursor-enabled");
  let frame=0;
  const move=(event:MouseEvent)=>{const x=event.clientX,y=event.clientY;if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(ref.current){ref.current.style.transform="translate3d("+x+"px,"+y+"px,0)";ref.current.classList.add("is-visible");}});};
  const leave=()=>ref.current?.classList.remove("is-visible");
  window.addEventListener("mousemove",move,{passive:true});document.addEventListener("mouseleave",leave);
  return()=>{document.documentElement.classList.remove("bag-cursor-enabled");window.removeEventListener("mousemove",move);document.removeEventListener("mouseleave",leave);if(frame)cancelAnimationFrame(frame);};
 },[]);
 return <div ref={ref} className="bag-cursor" aria-hidden="true"><svg viewBox="0 0 36 36" role="presentation"><path d="M9 13h18l2 18H7l2-18Z"/><path d="M13 13V9a5 5 0 0 1 10 0v4"/><path d="M11 18h14" className="zipper-track"/><path d="M18 16v5m-2-3h4" className="zipper-pull"/></svg></div>;
}

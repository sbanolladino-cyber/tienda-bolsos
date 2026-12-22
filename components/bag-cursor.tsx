"use client";

import { useEffect, useState } from "react";

export default function BagCursor() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (window.location.pathname.startsWith("/admin")) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;
    document.documentElement.classList.add("bag-cursor-enabled");
    const move = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      document.documentElement.classList.remove("bag-cursor-enabled");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);
  return <div className={`bag-cursor ${visible ? "is-visible" : ""}`} style={{ transform: `translate3d(${position.x}px,${position.y}px,0)` }} aria-hidden="true">
    <svg viewBox="0 0 36 36" role="presentation">
      <path d="M9 13h18l2 18H7l2-18Z" />
      <path d="M13 13V9a5 5 0 0 1 10 0v4" />
      <path d="M11 18h14" className="zipper-track" />
      <path d="M18 16v5m-2-3h4" className="zipper-pull" />
    </svg>
  </div>;
}

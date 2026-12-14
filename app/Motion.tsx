"use client";
import { useEffect, useRef } from "react";

export default function Motion() {
  const rk = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      if (rk.current) rk.current.style.top = `${p * 100}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <div className="track" aria-hidden="true">
      <div className="rk" ref={rk}>
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path d="M12 2c3 3 4.5 7 4 12l-4 3-4-3c-.5-5 1-9 4-12z" fill="#c9a7ea" />
          <circle cx="12" cy="9" r="1.8" fill="#0a0412" />
          <path d="M8 14l-3 4 4-1zM16 14l3 4-4-1z" fill="#8d4fd0" />
          <path d="M12 18c.8 1.4.8 2.8 0 4-.8-1.2-.8-2.6 0-4z" fill="#f6b73c" />
        </svg>
      </div>
    </div>
  );
}

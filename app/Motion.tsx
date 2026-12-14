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
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav a[href^='#']"));
    const so = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) links.forEach((l) => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => so.observe(s));
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      if (rk.current) rk.current.style.top = `${p * 100}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); so.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);
  return (
    <div className="track" aria-hidden="true">
      <div className="rk" ref={rk}><img src="/rocket.png" alt="" width="36" height="30" /></div>
    </div>
  );
}

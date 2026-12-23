"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

/**
 * Subtle depth: the brand card drifts slightly slower than the page on desktop.
 * Off on small screens and with prefers-reduced-motion. Uses transforms only (no layout shift).
 */
export function HeroParallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.to(el, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom top", scrub: 0.6 },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="will-change-transform">
      {children}
    </div>
  );
}

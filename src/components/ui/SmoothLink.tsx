"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

/** Distance from the top of the page, ignoring CSS transforms (the scroll-reveal offset). */
function pageTop(el: HTMLElement) {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

/**
 * next/link that scrolls to on-page anchors ("/#services") itself when already on the home page.
 * Next skips hash scrolling in some cases; this keeps every anchor link reliable and respects
 * reduced motion and the sticky-header offset (scroll-margin-top). Other links behave normally.
 */
export function SmoothLink({ href, onClick, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof href !== "string" || !href.startsWith("/#") || pathname !== "/") return;
    const target = document.getElementById(href.slice(2));
    if (!target) return;

    e.preventDefault();
    window.history.pushState(null, "", href);
    // Measure on the next frame, after any onClick state change (e.g. the mobile drawer closing) has rendered.
    window.requestAnimationFrame(() => {
      const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, pageTop(target) - offset), behavior: reduce ? "auto" : "smooth" });
    });
  };

  return <Link href={href} {...props} onClick={handleClick} />;
}
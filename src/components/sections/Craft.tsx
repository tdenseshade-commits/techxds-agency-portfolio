"use client";

import { useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const VIEWPORTS = [
  {
    id: "desktop",
    label: "Desktop",
    icon: "desktop_windows",
    spec: "1280px · 12-Column Grid · 64px Display",
    cards: [
      {
        tag: "WIDESCREEN HIERARCHY",
        tagClass: "text-primary",
        title: "Asymmetric 12-Track Grid",
        text: "Balanced 7/5 hero split, horizontal service tabs, and generous 80px section rhythm.",
      },
      {
        tag: "INTERACTION",
        tagClass: "text-tx-amber",
        text: "Hover states, scroll-triggered reveals, and pointer-aware transitions.",
      },
    ],
  },
  {
    id: "tablet",
    label: "Tablet",
    icon: "tablet_mac",
    spec: "768px · 2-Column Adaptive · 48px Display",
    cards: [
      {
        tag: "ADAPTIVE 2-COLUMN",
        tagClass: "text-tx-coral",
        title: "Fluid Breakpoint Reflow",
        text: "Multi-column grids step down cleanly to 2-column tracks with 24px gutters.",
      },
      {
        tag: "ERGONOMICS",
        tagClass: "text-tx-amber",
        text: "48px touch targets paired with crisp hover fallbacks for hybrid devices.",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    icon: "smartphone",
    spec: "390px · Single-Column Fluid · 32px Display",
    cards: [
      {
        tag: "MOBILE-FIRST 390PX",
        tagClass: "text-tx-magenta",
        title: "Single-Column Focus",
        text: "32px display scale, thumb-reachable CTAs, and zero horizontal overflow.",
      },
    ],
  },
] as const;

export function Craft() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const vp = VIEWPORTS[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = VIEWPORTS.length - 1;
    let next = active;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Reveal
      as="section"
      id="craft"
      className="border-y border-outline-variant bg-surface-container-lowest py-12 lg:py-section-lg"
    >
      <Container className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-6">
          <span className="font-label text-label-md text-secondary">CROSS-DEVICE ARCHITECTURE</span>
          <h2 className="font-headline text-headline-lg-mobile text-balance text-tx-silver lg:text-headline-lg">
            Engineered for every screen size from day one.
          </h2>
          <p className="font-body text-body-md text-pretty text-neutral-70">
            Switch between Desktop, Tablet, and Mobile views to inspect how TechX DenseShade structures
            typography, spacing, and interactive targets across breakpoints.
          </p>

          <div
            role="tablist"
            aria-label="Viewport preview"
            onKeyDown={onKeyDown}
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-2 rounded-lg border border-outline-variant bg-surface-container p-1.5"
          >
            {VIEWPORTS.map((v, i) => (
              <button
                key={v.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`vp-${v.id}`}
                aria-selected={i === active}
                aria-controls="vp-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-base px-4 py-2 font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  i === active
                    ? "bg-surface-container-high text-tx-silver"
                    : "text-neutral-70 hover:text-on-surface"
                }`}
              >
                <Icon name={v.icon} className={`text-[18px] ${i === active ? "text-tx-magenta" : ""}`} />
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-col gap-6 rounded-xl border border-outline-variant bg-surface-container-low p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-outline-variant pb-4">
              <div className="flex shrink-0 items-center gap-2" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-tx-magenta" />
                <span className="size-2.5 rounded-full bg-tx-coral" />
                <span className="size-2.5 rounded-full bg-tx-amber" />
              </div>
              <span
                aria-live="polite"
                className="min-w-0 text-right font-label text-label-sm tabular-nums text-neutral-70"
              >
                {vp.spec}
              </span>
            </div>

            <div
              role="tabpanel"
              id="vp-panel"
              aria-labelledby={`vp-${vp.id}`}
              className={`grid grid-cols-1 gap-4 ${
                vp.cards.length === 2
                  ? vp.id === "desktop"
                    ? "sm:grid-cols-3"
                    : "sm:grid-cols-2"
                  : ""
              }`}
            >
              {vp.cards.map((card, i) => {
                const hasTitle = "title" in card;
                return (
                  <div
                    key={card.tag}
                    className={`flex flex-col rounded-lg border border-outline-variant bg-surface-container p-5 ${
                      hasTitle ? "gap-2" : "justify-between gap-3"
                    } ${vp.id === "desktop" && i === 0 ? "sm:col-span-2" : ""}`}
                  >
                    <span className={`font-label text-label-sm ${card.tagClass}`}>{card.tag}</span>
                    {hasTitle ? (
                      <>
                        <span className="font-headline text-headline-md text-tx-silver">{card.title}</span>
                        <p className="font-body text-body-sm text-neutral-70">{card.text}</p>
                      </>
                    ) : (
                      <span className="font-body text-body-sm text-neutral-80">{card.text}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Reveal>
  );
}
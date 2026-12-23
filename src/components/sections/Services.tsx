"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { OVERVIEW, OVERVIEW_TITLE, SERVICES, contactHref } from "@/lib/services";

const tabBase =
  "rounded-base border px-3.5 py-2 font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:px-4 lg:py-2.5 lg:text-label-lg";
const tabActive = "border-tx-magenta bg-surface-container-high text-tx-silver lg:border-transparent";
const tabIdle =
  "border-outline-variant bg-surface-container-low text-neutral-70 hover:text-on-surface lg:border-transparent lg:bg-transparent";

export function Services() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const service = SERVICES[active];

  // WAI-ARIA tabs: arrow keys / Home / End move between tabs.
  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = SERVICES.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Reveal as="section" id="services" className="py-12 lg:py-section-lg">
      <Container className="flex flex-col gap-8 lg:gap-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-2 lg:gap-3">
            <span className="font-label text-label-md text-primary">
              <span className="lg:hidden">CORE SERVICES</span>
              <span className="hidden lg:inline">CORE SERVICE POSITIONING</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-balance text-tx-silver lg:text-headline-lg">
              <span className="lg:hidden">Five focused disciplines for modern brands.</span>
              <span className="hidden lg:inline">Five disciplines built for clarity, motion, and conversion.</span>
            </h2>
            <p className="font-body text-body-md text-pretty text-neutral-70">
              <span className="lg:hidden">Tap any service pillar to inspect its deliverables.</span>
              <span className="hidden lg:inline">
                Select any service pillar below to inspect its specific deliverables, engineering focus,
                and how it supports your brand across desktop, tablet, and mobile.
              </span>
            </p>
          </div>
          <div className="hidden w-fit items-center gap-2 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1.5 lg:flex">
            <span className="size-2 rounded-full bg-tx-amber" aria-hidden="true" />
            <span className="font-label text-label-sm text-neutral-80">Interactive Service Explorer</span>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div
            role="tablist"
            aria-label="Core service categories"
            onKeyDown={onKeyDown}
            className="flex flex-wrap items-center gap-2 lg:rounded-lg lg:border lg:border-outline-variant lg:bg-surface-container-lowest lg:p-2"
          >
            {SERVICES.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={i === active}
                aria-controls="service-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`${tabBase} ${i === active ? tabActive : tabIdle}`}
              >
                <span className="lg:hidden">{s.short}</span>
                <span className="hidden lg:inline">
                  {i + 1}. {s.long}
                </span>
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id="service-panel"
            aria-labelledby={`tab-${service.id}`}
            tabIndex={0}
            className="rounded-xl border border-outline-variant bg-surface-container-low p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:p-8"
          >
            {/* Mobile layout */}
            <div className="flex flex-col gap-4 lg:hidden">
              <div className="flex items-center gap-3">
                <Icon name={service.icon} className={`text-[24px] ${service.iconClass}`} />
                <h3 className="font-headline text-headline-md text-tx-silver">{service.title}</h3>
              </div>
              <p className="font-body text-body-md text-neutral-70">{service.descMobile}</p>
              <ul className="flex flex-col gap-2.5 border-t border-outline-variant pt-2">
                {service.itemsMobile.map((item) => (
                  <li key={item} className="flex items-center gap-2 font-body text-body-sm text-on-surface">
                    <Icon name="check_circle" className={`shrink-0 text-[18px] ${service.checkClass}`} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={contactHref(service.value)}
                className="inline-flex w-fit items-center gap-2 font-label text-label-lg text-primary hover:text-tx-amber"
              >
                {service.cta}
                <Icon name="arrow_forward" className="text-[18px]" />
              </Link>
            </div>

            {/* Desktop layout */}
            <div className="hidden gap-8 lg:grid lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div className="flex flex-col gap-4">
                  <div className="flex size-12 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-high">
                    <Icon name={service.icon} className={`text-[24px] ${service.iconClass}`} />
                  </div>
                  <h3 className="font-headline text-headline-md text-tx-silver">{service.title}</h3>
                  <p className="font-body text-body-md text-pretty text-neutral-70">{service.descDesktop}</p>
                </div>
                <Link
                  href={contactHref(service.value)}
                  className="inline-flex w-fit items-center gap-2 font-label text-label-lg text-primary transition-colors duration-state-change hover:text-tx-amber"
                >
                  {service.cta}
                  <Icon name="arrow_forward" className="text-[18px]" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {service.itemsDesktop.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-lg border border-outline-variant bg-surface-container p-4"
                  >
                    <Icon name="check_circle" className={`mt-0.5 shrink-0 text-[20px] ${service.checkClass}`} />
                    <div className="flex flex-col gap-1">
                      <span className="font-headline text-headline-sm text-tx-silver">{item.title}</span>
                      <span className="font-body text-body-sm text-neutral-70">{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* At-a-glance overview (desktop design only) */}
          <ul className="hidden grid-cols-2 items-stretch gap-4 lg:grid lg:grid-cols-5">
            {SERVICES.map((s) => (
              <li key={s.id} className="contents">
                <article className="flex h-full flex-col justify-between gap-4 rounded-lg border border-outline-variant bg-surface-container-low p-5 transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <header className="flex flex-col gap-2">
                    <Icon name={s.icon} className={`text-[22px] ${s.iconClass}`} />
                    <h3 className="font-headline text-headline-sm text-tx-silver">{OVERVIEW_TITLE[s.id]}</h3>
                  </header>
                  <p className="font-body text-body-sm text-neutral-70">{OVERVIEW[s.id]}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Reveal>
  );
}
"use client";

import { SmoothLink as Link } from "@/components/ui/SmoothLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DESKTOP_NAV, MOBILE_NAV } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

/**
 * Sticky header. Below 1024px: logo plus menu button with an inline drawer (mobile design).
 * From 1024px: horizontal nav plus "Start a Project" (desktop design).
 */
export function Header() {
  const pathname = usePathname();
  const onContact = pathname === "/contact";
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Escape closes the drawer and returns focus to the toggle; resizing to desktop resets it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-5 md:px-page-margin lg:h-20 lg:gap-6">
        <Logo onNavigate={close} />

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {DESKTOP_NAV.map((item) => {
            const current = item.href === "/contact" && onContact;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`font-label text-label-lg transition-colors duration-state-change ${
                  current ? "text-tx-silver" : "text-neutral-70 hover:text-tx-silver"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href="/contact" className="px-5 py-2.5 max-lg:hidden">
            Start a Project
          </ButtonLink>
          <button
            ref={buttonRef}
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-base border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-state-change hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="text-[22px]" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        hidden={!open}
        className="flex flex-col gap-3 border-t border-outline-variant bg-surface-container-lowest px-5 pb-5 pt-2 md:px-page-margin lg:hidden"
      >
        {MOBILE_NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            className="py-2 font-label text-label-lg text-neutral-80 hover:text-tx-silver"
          >
            {item.label}
          </Link>
        ))}
        {onContact ? (
          <Link
            href="/contact"
            onClick={close}
            aria-current="page"
            className="py-2 font-label text-label-lg text-tx-silver"
          >
            Client Contact
          </Link>
        ) : (
          <ButtonLink href="/contact" onClick={close} className="mt-1 w-full px-5 py-3">
            Start a Project
          </ButtonLink>
        )}
      </nav>
    </header>
  );
}

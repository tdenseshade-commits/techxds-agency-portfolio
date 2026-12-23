import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { SmoothLink } from "@/components/ui/SmoothLink";
import { SITE, DESKTOP_NAV } from "@/lib/site";

// Update this value when the copyright year changes.
const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest py-8 lg:py-12">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="flex max-w-sm flex-col items-center md:items-start">
            <Logo />

            <p className="mt-4 font-body text-body-sm leading-relaxed text-neutral-70">
              {SITE.description}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="hidden flex-wrap items-center justify-end gap-x-6 gap-y-3 md:flex"
          >
            {DESKTOP_NAV.map((item) => (
              <SmoothLink
                key={item.href}
                href={item.href}
                className="rounded-base font-label text-label-sm text-neutral-70 transition-colors duration-state-change hover:text-tx-silver focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {item.label}
              </SmoothLink>
            ))}
          </nav>
        </div>

        <div className="mt-7 border-t border-outline-variant pt-5 text-center md:text-left">
          <p className="font-body text-body-sm text-neutral-70">
            © {COPYRIGHT_YEAR} {SITE.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

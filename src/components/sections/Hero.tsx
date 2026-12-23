import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { HeroParallax } from "./HeroParallax";

const STATS = [
  { value: "05", short: "Services", long: "Core Pillars", color: "text-tx-silver" },
  { value: "60fps", short: "GSAP", long: "GSAP Motion", color: "text-tx-coral" },
  { value: "100%", short: "Custom", long: "Custom Code", color: "text-tx-amber" },
];

export function Hero() {
  return (
    <section className="border-b border-outline-variant bg-surface-container-lowest py-10 lg:py-section-lg">
      <Container className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-7 lg:gap-6">
          <Badge>
            B2B &amp; B2C Web <span className="hidden lg:inline">Engineering </span>Studio
          </Badge>

          <h1 className="font-display text-display-xl-mobile text-balance text-tx-silver lg:text-display-xl">
            We craft digital experiences that bring brands to life.
          </h1>

          <p className="max-w-prose font-body text-body-md text-pretty text-neutral-70 lg:text-body-lg">
            <span className="lg:hidden">
              We don&rsquo;t just build websites. Every detail matters: the code, the movement, the
              interactions, and the typography.
            </span>
            <span className="hidden lg:inline">
              We don&rsquo;t just build websites. Every detail matters: the custom code, the
              GSAP-powered movement, the tactile interactions, the typography, and the cross-device
              experience.
            </span>
          </p>

          <div className="flex flex-col gap-3 pt-1 lg:flex-row lg:flex-wrap lg:items-center lg:gap-4 lg:pt-2">
            <ButtonLink href="/#services" className="w-full px-6 py-3 lg:w-auto">
              Explore Services
              <Icon name="arrow_downward" className="text-[18px]" />
            </ButtonLink>
            <ButtonLink variant="secondary" href="/contact" className="w-full px-6 py-3 lg:hidden">
              Request Consultation
            </ButtonLink>
            <ButtonLink
              variant="secondary"
              href="/#craft"
              className="px-6 py-3 max-lg:hidden"
            >
              Inspect Responsive Craft
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroParallax>
            <div className="overflow-hidden rounded-xl border border-outline-variant bg-tx-obsidian">
              <div className="h-1 w-full bg-linear-to-r from-tx-violet via-tx-magenta to-tx-amber" />
              <div className="flex flex-col items-center gap-5 p-6 lg:gap-6 lg:p-8">
                <Image
                  src="/brand/logo-512.webp"
                  alt="TechX DenseShade brand mark"
                  width={192}
                  height={192}
                  priority
                  sizes="(min-width: 1024px) 192px, 144px"
                  className="size-36 rounded-lg object-contain lg:size-48"
                />
                <dl className="grid w-full grid-cols-3 gap-2 border-t border-outline-variant pt-4 lg:gap-3">
                  {STATS.map((s) => (
                    <div
                      key={s.value}
                      className="flex min-w-0 flex-col gap-0.5 rounded-md bg-surface-container-low p-2.5 text-center lg:gap-1 lg:p-3 lg:text-left"
                    >
                      <dt className="order-2 truncate font-label text-label-sm text-neutral-70">
                        <span className="lg:hidden">{s.short}</span>
                        <span className="hidden lg:inline">{s.long}</span>
                      </dt>
                      <dd className={`font-headline text-headline-sm tabular-nums ${s.color}`}>
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </HeroParallax>
        </div>
      </Container>
    </section>
  );
}

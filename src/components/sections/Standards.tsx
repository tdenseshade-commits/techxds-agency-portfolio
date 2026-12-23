import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SmoothLink } from "@/components/ui/SmoothLink";

const STANDARDS = [
  {
    number: "01",
    title: "Clean, Maintainable Code",
    mobileTitle: "Clean, Maintainable Code",
    eyebrow: "Zero Template Bloat",
    eyebrowColor: "text-[#FFB1C7]",
    description:
      "Semantic HTML, modular React or vanilla architectures, and disciplined CSS tokens that scale cleanly as your business grows.",
    mobileDescription:
      "Semantic markup and modular React architectures built without template bloat.",
    badge: "B2B & Corporate Ready",
    link: "Request Architecture",
  },
  {
    number: "02",
    title: "Purposeful Motion & Speed",
    mobileTitle: "60fps Motion & Speed",
    eyebrow: "60fps Performance Budget",
    eyebrowColor: "text-[#FFB59F]",
    description:
      "GPU-composited GSAP animations paired with optimized imagery and cross-browser testing so rich visuals never slow down conversion.",
    mobileDescription:
      "GPU-composited GSAP animations paired with fast load times on mobile networks.",
    badge: "B2C & Luxury Ready",
    link: "Start a Project",
  },
] as const;

export function Standards() {
  return (
    <Reveal
      as="section"
      id="standards"
      className="border-y border-[#5A3F47] bg-[#0D0D1B] py-12 text-[#E3E0F5] md:border-0 md:bg-[#121220] md:py-20"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 md:gap-10 md:px-6">
        {/* Section Header */}
        <div className="flex max-w-2xl flex-col gap-2 md:gap-3">
          <span className="font-label text-xs font-medium tracking-[0.5px] text-[#F5AEFF] uppercase">
            <span className="hidden md:inline">Craft &amp; Standards</span>
            <span className="md:hidden">Engineering Standards</span>
          </span>

          <h2 className="font-headline text-2xl leading-[30px] tracking-[-0.25px] font-semibold text-[#F4F4F9] text-balance md:text-[36px] md:leading-[44px] md:tracking-[-0.5px]">
            Built for B2B authority and B2C engagement.
          </h2>

          <p className="hidden font-body text-base leading-6 text-[#ABA9BD] text-pretty md:block">
            Every project—whether a corporate flagship or a high-converting
            product launch—follows four non-negotiable engineering standards.
          </p>
        </div>

        {/* Two Equal-Width Cards */}
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6">
          {STANDARDS.map((standard) => (
            <article
              key={standard.number}
              className="flex flex-col justify-between gap-2 rounded-2xl border border-[#5A3F47] bg-[#1A1A29] p-5 md:h-full md:gap-6 md:bg-[#1E1E2D] md:p-6"
            >
              <div className="flex flex-col gap-2 md:gap-3">
                <header className="flex flex-col gap-1">
                  <h3 className="font-headline text-xl leading-7 font-semibold text-[#F4F4F9]">
                    <span className="hidden md:inline">{standard.title}</span>
                    <span className="md:hidden">{standard.mobileTitle}</span>
                  </h3>

                  <p
                    className={`hidden font-label text-xs leading-4 font-medium tracking-[0.5px] md:block ${standard.eyebrowColor}`}
                  >
                    {standard.eyebrow}
                  </p>
                </header>

                <p className="hidden font-body text-base leading-6 text-[#ABA9BD] md:block">
                  {standard.description}
                </p>

                <p className="font-body text-sm leading-5 text-[#ABA9BD] md:hidden">
                  {standard.mobileDescription}
                </p>
              </div>

              {/* Desktop-only Card Footer */}
              <footer className="hidden items-center justify-between border-t border-[#5A3F47] pt-4 md:flex">
                <span className="font-label text-xs leading-4 font-medium tracking-[0.75px] text-[#908FA2]">
                  {standard.badge}
                </span>

                <SmoothLink
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-base font-body text-sm font-semibold text-[#FFB1C7] transition-colors duration-150 hover:text-[#FFA718] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{standard.link}</span>
                  <Icon name="arrow_forward" className="text-[18px]" />
                </SmoothLink>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

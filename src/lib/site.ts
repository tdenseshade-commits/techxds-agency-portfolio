/** Central site config. */
export const SITE = {
  name: "TechX DenseShade",
  description:
    "TechX DenseShade is a digital experience and web engineering studio: custom-coded websites, GSAP motion, responsive experiences, landing pages and optimization.",
  // Set NEXT_PUBLIC_SITE_URL in production (used for metadata only).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "t.denseshade@gmail.com",
} as const;

/** Desktop nav (desktop design). */
export const DESKTOP_NAV = [
  { label: "Services", href: "/#services" },
  { label: "Interactive Craft", href: "/#craft" },
  { label: "Standards", href: "/#standards" },
  { label: "Contact", href: "/contact" },
] as const;

/** Mobile drawer links (mobile design). */
export const MOBILE_NAV = [
  { label: "Core Services", href: "/#services" },
  { label: "Responsive Craft", href: "/#craft" },
  { label: "Engineering Standards", href: "/#standards" },
] as const;

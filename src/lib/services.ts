/** Service content. Desktop and mobile copy follow the two design files. */
export const SERVICE_VALUES = [
  "Web Development",
  "Motion & Interaction Design",
  "Responsive Experiences",
  "Landing Pages",
  "Website Optimization",
] as const;
export type ServiceValue = (typeof SERVICE_VALUES)[number];

export type Service = {
  id: string;
  /** Value submitted with the inquiry form. */
  value: ServiceValue;
  /** Tab label: short on mobile, long on desktop. */
  short: string;
  long: string;
  /** Select / form-chip labels. */
  chipShort: string;
  chipLong: string;
  title: string;
  icon: string;
  iconClass: string;
  checkClass: string;
  descMobile: string;
  descDesktop: string;
  cta: string;
  itemsMobile: string[];
  itemsDesktop: { title: string; text: string }[];
};

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    value: "Web Development",
    short: "Web Dev",
    long: "Web Development",
    chipShort: "Web Dev",
    chipLong: "Web Development",
    title: "Web Development",
    icon: "code",
    iconClass: "text-tx-magenta",
    checkClass: "text-tx-coral",
    descMobile:
      "Custom-coded websites, corporate platforms, luxury brand sites, portfolios, and React-based builds.",
    descDesktop:
      "Bespoke, custom-coded websites engineered without bloated templates—built for corporate authority, luxury brand storytelling, and modern React architectures.",
    cta: "Scope a Web Build",
    itemsMobile: [
      "Custom-coded & React architecture",
      "Business, corporate & luxury brand sites",
      "Desktop & mobile-optimized delivery",
    ],
    itemsDesktop: [
      { title: "Custom-Coded Websites", text: "Clean semantic HTML, CSS, and modular JavaScript." },
      { title: "Business & Corporate", text: "Structured service architecture that builds client trust." },
      { title: "Luxury Brand & Portfolios", text: "Editorial pacing, refined typography, and bespoke layouts." },
      { title: "React-Based Development", text: "Component-driven interfaces ready for desktop and mobile." },
    ],
  },
  {
    id: "motion",
    value: "Motion & Interaction Design",
    short: "Motion & GSAP",
    long: "Motion & Interaction",
    chipShort: "Motion & GSAP",
    chipLong: "Motion & Interaction",
    title: "Motion & Interaction Design",
    icon: "animation",
    iconClass: "text-tx-coral",
    checkClass: "text-tx-amber",
    descMobile:
      "GSAP-powered animations, smooth scrolling, scroll triggers, custom hover effects, and micro-interactions.",
    descDesktop:
      "Choreographed movement that guides attention and rewards exploration—powered by GSAP timelines, smooth scrolling, and responsive micro-interactions.",
    cta: "Add Motion Craft",
    itemsMobile: [
      "GSAP timelines & scroll-triggered reveals",
      "Interactive transitions & custom hover craft",
      "Engaging, damped micro-interactions",
    ],
    itemsDesktop: [
      { title: "GSAP-Powered Animations", text: "Frame-accurate timelines and silky easing curves." },
      { title: "Scroll-Triggered Reveals", text: "Smooth scrolling experiences paced to user intent." },
      { title: "Custom Hover Effects", text: "Tactile feedback on cards, buttons, and navigation." },
      { title: "Micro-Interactions", text: "Subtle state transitions that make interfaces feel alive." },
    ],
  },
  {
    id: "responsive",
    value: "Responsive Experiences",
    short: "Responsive",
    long: "Responsive Experiences",
    chipShort: "Responsive",
    chipLong: "Responsive Experiences",
    title: "Responsive Experiences",
    icon: "devices",
    iconClass: "text-tx-violet",
    checkClass: "text-tx-magenta",
    descMobile:
      "Mobile-first development, desktop and tablet optimization, and touch-friendly cross-device interactions.",
    descDesktop:
      "Mobile-first engineering calibrated for desktop, tablet, and smartphone viewports—delivering consistent visual quality and touch-friendly ergonomics.",
    cta: "Plan Cross-Device UX",
    itemsMobile: [
      "Mobile-first & tablet-tuned grids",
      "Touch-friendly controls & spacing",
      "Consistent visuals across all screens",
    ],
    itemsDesktop: [
      { title: "Mobile-First Architecture", text: "Fluid grids that scale up cleanly to wide monitors." },
      { title: "Tablet & Desktop Tuning", text: "Deliberate breakpoint rules with zero awkward wrapping." },
      { title: "Touch-Friendly Controls", text: "Generous tap targets and thumb-reachable navigation." },
      { title: "Visual Consistency", text: "Unified spacing, typography, and brand tone everywhere." },
    ],
  },
  {
    id: "landing",
    value: "Landing Pages",
    short: "Landing Pages",
    long: "Landing Pages",
    chipShort: "Landing Pages",
    chipLong: "Landing Pages",
    title: "Landing Pages",
    icon: "ads_click",
    iconClass: "text-tx-amber",
    checkClass: "text-tx-coral",
    descMobile:
      "High-impact, conversion-focused landing pages with strategic CTA placement and lead-generation flows.",
    descDesktop:
      "High-impact, conversion-focused landing pages designed to clarify your value proposition, guide visitor attention, and drive qualified leads.",
    cta: "Launch a Landing Page",
    itemsMobile: [
      "Brand-focused service presentation",
      "Conversion-oriented CTA hierarchy",
      "Lead-generation page experiences",
    ],
    itemsDesktop: [
      { title: "Brand-Focused Design", text: "Cohesive visual identity from first fold to footer." },
      { title: "Service Presentation", text: "Structured layouts so clients grasp your offer fast." },
      { title: "Strategic CTA Placement", text: "Clear conversion paths without aggressive clutter." },
      { title: "Lead-Generation Flows", text: "Frictionless inquiry experiences for B2B and B2C." },
    ],
  },
  {
    id: "optimization",
    value: "Website Optimization",
    short: "Optimization",
    long: "Website Optimization",
    chipShort: "Optimization",
    chipLong: "Website Optimization",
    title: "Website Optimization",
    icon: "speed",
    iconClass: "text-primary",
    checkClass: "text-tx-amber",
    descMobile:
      "Performance improvements, image optimization, code refinement, debugging, and cross-browser QA.",
    descDesktop:
      "Comprehensive performance engineering, code refinement, asset optimization, and cross-browser debugging to keep existing sites fast and reliable.",
    cta: "Optimize Existing Site",
    itemsMobile: [
      "Speed & image optimization",
      "Code refinement & bug fixing",
      "Responsive & cross-browser testing",
    ],
    itemsDesktop: [
      { title: "Performance & Images", text: "Asset compression, lazy loading, and Core Web Vitals tuning." },
      { title: "Code Refinement & QA", text: "Bug fixing, debugging, and clean refactoring." },
      { title: "Cross-Browser Testing", text: "Responsive verification across modern engines and devices." },
      { title: "Ongoing Improvements", text: "Iterative UX, speed, and conversion refinements over time." },
    ],
  },
];

/** Overview cards (desktop design). */
export const OVERVIEW: Record<string, string> = {
  "web-dev": "Custom-coded corporate, luxury brand, portfolio, and React sites.",
  motion: "GSAP timelines, scroll triggers, smooth transitions, and hover craft.",
  responsive: "Mobile-first, tablet-tuned, and touch-friendly cross-device layouts.",
  landing: "Conversion-focused architecture with strategic CTA placement.",
  optimization: "Speed tuning, image optimization, debugging, and browser QA.",
};
export const OVERVIEW_TITLE: Record<string, string> = {
  "web-dev": "Web Development",
  motion: "Motion & Interaction",
  responsive: "Responsive UX",
  landing: "Landing Pages",
  optimization: "Optimization",
};

export const contactHref = (service?: ServiceValue) =>
  service ? `/contact?service=${encodeURIComponent(service)}` : "/contact";
import { SmoothLink as Link } from "@/components/ui/SmoothLink";
import type { ComponentProps } from "react";

const base =
  "inline-flex max-w-full items-center justify-center gap-2 rounded-base text-center font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

/** The design's button-primary and button-secondary styles. */
export const buttonStyles = {
  primary: `${base} bg-linear-to-r from-tx-magenta via-tx-coral to-tx-amber text-tx-obsidian transition-transform duration-state-change ease-state-change hover:scale-[1.02] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100`,
  secondary: `${base} bg-surface-container-high border border-outline-variant text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-bright`,
} as const;

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles };

export function ButtonLink({ variant = "primary", className = "", ...props }: Props) {
  return <Link {...props} className={`${buttonStyles[variant]} ${className}`} />;
}

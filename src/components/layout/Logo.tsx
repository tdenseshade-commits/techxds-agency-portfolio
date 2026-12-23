import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

/** Header logo lockup. The image is the unchanged logo from the design files. */
export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="inline-flex items-center gap-2.5 rounded-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:gap-3"
      aria-label={`${SITE.name} home`}
    >
      <Image
        src="/brand/logo-96.webp"
        alt=""
        width={40}
        height={40}
        priority
        className="size-9 rounded-base border border-outline-variant bg-tx-obsidian object-cover lg:size-10"
      />
      <span className="flex flex-col">
        <span className="font-headline text-headline-sm leading-none text-tx-silver">TechX</span>
        <span className="font-label text-label-sm tracking-wider text-neutral-70 lg:tracking-widest">
          DENSESHADE
        </span>
      </span>
    </Link>
  );
}

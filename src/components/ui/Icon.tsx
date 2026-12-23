/** Material Symbols glyph. Add new icon names to ICON_NAMES in src/app/layout.tsx. */
export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}

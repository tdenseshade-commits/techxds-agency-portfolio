/** The design's status badge (coral dot plus label). */
export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span
      role="status"
      className="inline-flex w-fit items-center gap-2 rounded-full border border-outline-variant bg-surface-container-high px-3 py-1 font-label text-label-sm text-on-surface"
    >
      <span className="size-2 shrink-0 rounded-full bg-tx-coral" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

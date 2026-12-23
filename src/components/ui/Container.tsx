/** Page container: 20px gutters on mobile (mobile design), 24px from md (desktop design). */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 md:px-page-margin ${className}`}>{children}</div>
  );
}

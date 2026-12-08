// The small label above section headings ("— OVER ONS"), used on every page
// so they all look the same: a short rounded teal dash and small, widely
// spaced capitals. Use tone="light" on dark backgrounds.
export function Eyebrow({
  children,
  tone = 'dark',
  className = '',
}: {
  children: React.ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${
        tone === 'light' ? 'text-white/80' : 'text-foreground/75'
      } ${className}`}
    >
      <span aria-hidden="true" className="h-[2px] w-8 shrink-0 rounded-full bg-accent" />
      {children}
    </p>
  )
}

// Small teal line + uppercase eyebrow, with a bold heading underneath.
// Used at the top of most sections ("— ONZE EXPERTISE / Van ervaren …").
export function SectionHeading({ eyebrow, heading }: { eyebrow?: string | null; heading?: string | null }) {
  if (!eyebrow && !heading) return null

  return (
    <div>
      {eyebrow ? (
        <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-foreground">
          <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
          {eyebrow}
        </p>
      ) : null}
      {heading ? (
        <h2 className="mt-4 max-w-2xl text-balance text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
          {heading}
        </h2>
      ) : null}
    </div>
  )
}

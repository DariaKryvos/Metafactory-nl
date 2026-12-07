import Link from 'next/link'

import type { Homepage } from '@/sanity/lib/types'

type HomeCtaProps = Pick<Homepage, 'ctaHeading' | 'ctaColumns'>

const buttonStyles = {
  // Solid orange
  Primary: 'bg-secondary text-white hover:brightness-110',
  // Orange outline, fills orange on hover
  Secondary: 'border border-secondary text-foreground hover:bg-secondary hover:text-white',
}

// Closing section: big heading on the left, two columns with a button each
// (e.g. one for organisations, one for engineers).
export function HomeCta({ ctaHeading, ctaColumns }: HomeCtaProps) {
  if (!ctaHeading) return null

  return (
    <section className="relative isolate overflow-hidden bg-[#f9f9f9]">
      {/* Decorative teal and orange triangles in the bottom-right corner */}
      <div aria-hidden="true" className="absolute bottom-0 right-0 -z-10 h-24 w-40 sm:h-32 sm:w-56">
        <div className="absolute inset-0 bg-secondary [clip-path:polygon(100%_25%,100%_100%,15%_100%)]" />
        <div className="absolute inset-0 bg-accent [clip-path:polygon(100%_0,100%_100%,55%_100%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-0 lg:px-8 lg:py-20 2xl:max-w-[min(94vw,2200px)]">
        <h2 className="text-5xl font-bold leading-[1.05] tracking-tight text-foreground lg:pr-12">{ctaHeading}</h2>

        {ctaColumns?.map((column) => {
          const style = column.buttonStyle ?? 'Primary'
          return (
            <div key={column._key} className="lg:border-l lg:border-foreground/15 lg:px-12">
              {column.eyebrow ? (
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground">{column.eyebrow}</p>
              ) : null}
              {column.text ? <p className="mt-3 leading-relaxed text-foreground/75">{column.text}</p> : null}
              {column.buttonLabel && column.buttonUrl ? (
                <Link
                  href={column.buttonUrl}
                  className={`mt-6 inline-flex items-center gap-3 rounded-sm px-6 py-3 font-semibold transition ${buttonStyles[style]}`}
                >
                  {column.buttonLabel}
                  <span aria-hidden="true">{style === 'Primary' ? '↗' : '→'}</span>
                </Link>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}

import Link from 'next/link'

import type { Homepage } from '@/sanity/lib/types'
import { Eyebrow } from './eyebrow'

type HomeCtaProps = Pick<Homepage, 'ctaHeading' | 'ctaColumns'>

const buttonStyles = {
  // Solid orange, same as the other "Plan een gesprek" buttons
  Primary: 'bg-secondary text-white hover:brightness-110',
  // Neutral outline, same as the other secondary buttons
  Secondary: 'border border-foreground/20 bg-card text-foreground hover:border-accent hover:text-accent',
}

// Closing section: heading on the left, two columns with a button each
// (one for organisations, one for engineers). Same light teal panel and
// dash labels as the closing sections on the other pages.
export function HomeCta({ ctaHeading, ctaColumns }: HomeCtaProps) {
  if (!ctaHeading) return null

  return (
    <section className="bg-surface-teal">
      <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr_1fr] lg:items-center lg:gap-0 lg:px-8 lg:py-20 2xl:max-w-[min(94vw,2200px)]">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:pr-12">{ctaHeading}</h2>

        {ctaColumns?.map((column) => {
          const style = column.buttonStyle ?? 'Primary'
          return (
            <div key={column._key} className="lg:border-l lg:border-foreground/10 lg:px-12">
              {column.eyebrow ? <Eyebrow>{column.eyebrow}</Eyebrow> : null}
              {column.text ? <p className="mt-4 text-lg leading-relaxed text-foreground/75">{column.text}</p> : null}
              {column.buttonLabel && column.buttonUrl ? (
                <Link
                  href={column.buttonUrl}
                  className={`group mt-7 inline-flex items-center gap-3 rounded-sm px-6 py-3 font-semibold transition ${buttonStyles[style]}`}
                >
                  {column.buttonLabel}
                  <span aria-hidden="true" className={style === 'Primary' ? '' : 'transition group-hover:translate-x-1'}>
                    {style === 'Primary' ? '↗' : '→'}
                  </span>
                </Link>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}

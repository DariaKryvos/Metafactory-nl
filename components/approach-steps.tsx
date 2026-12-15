import { Fragment } from 'react'

import type { ApproachStep } from '@/sanity/lib/types'
import { iconByName } from './icons'
import { SectionHeading } from './section-heading'

type ApproachStepsProps = {
  eyebrow: string | null
  heading: string | null
  text: string | null
  steps: ApproachStep[] | null
}

// Light teal band: heading + text on the left, the steps as small white
// boxes with arrows between them on the right.
export function ApproachSteps({ eyebrow, heading, text, steps }: ApproachStepsProps) {
  if (!heading) return null

  return (
    // id lets buttons link straight here, e.g. "/consultancy#aanpak"
    <section id="aanpak" className="w-full scroll-mt-8 bg-surface-teal">
      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        <div>
          <SectionHeading eyebrow={eyebrow} heading={heading} />
          {text ? <p className="mt-4 max-w-md leading-relaxed text-foreground/75">{text}</p> : null}
        </div>

        {steps?.length ? (
          <ol className="grid grid-cols-2 gap-4 sm:flex sm:items-center sm:gap-3">
            {steps.map((step, index) => (
              <Fragment key={step._key}>
                {index > 0 ? (
                  <li aria-hidden="true" className="hidden text-accent sm:block">
                    →
                  </li>
                ) : null}
                <li className="flex flex-1 flex-col items-center rounded-md bg-card px-3 py-5 text-center shadow-sm ring-1 ring-black/5">
                  <span className="text-accent">{iconByName(step.icon, 'h-8 w-8')}</span>
                  <span className="mt-3 font-bold text-foreground">{step.title}</span>
                  {step.text ? <span className="mt-1 text-xs leading-snug text-foreground/65">{step.text}</span> : null}
                </li>
              </Fragment>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  )
}

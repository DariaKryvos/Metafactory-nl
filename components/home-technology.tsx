import Image from 'next/image'
import Link from 'next/link'

import type { Homepage } from '@/sanity/lib/types'
import { CheckCircleIcon } from './icons'

type HomeTechnologyProps = Pick<
  Homepage,
  'techEyebrow' | 'techHeading' | 'techText' | 'techPoints' | 'techButton' | 'techImage'
>

// Dark teal band about OpenJCockpit: text + check list on the left,
// product image on the right fading into the background.
export function HomeTechnology({ techEyebrow, techHeading, techText, techPoints, techButton, techImage }: HomeTechnologyProps) {
  if (!techHeading) return null

  return (
    <section className="relative isolate overflow-hidden bg-[#041a1c] text-white">
      {techImage?.url ? (
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] lg:block">
          <Image src={techImage.url} alt="" fill sizes="58vw" className="object-cover object-left" />
          {/* Fade the image's left edge into the band colour */}
          <div className="absolute inset-y-0 -left-px w-2/5 bg-gradient-to-r from-[#041a1c] via-[#041a1c]/60 to-transparent" />
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24 2xl:max-w-[min(94vw,2200px)]">
        <div className="max-w-md">
          {techEyebrow ? (
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/90">{techEyebrow}</p>
          ) : null}
          <h2 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">{techHeading}</h2>
          {techText ? <p className="mt-4 text-xl leading-snug text-white/90">{techText}</p> : null}

          {techPoints?.length ? (
            <ul className="mt-8 space-y-3">
              {techPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 text-lg">
                  <CheckCircleIcon className="h-6 w-6 shrink-0 text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}

          {techButton?.label && techButton.url ? (
            <Link
              href={techButton.url}
              className="mt-10 inline-flex items-center gap-3 rounded-sm bg-secondary px-6 py-3.5 font-semibold text-white transition hover:brightness-110"
            >
              {techButton.label}
              <span aria-hidden="true">↗</span>
            </Link>
          ) : null}
        </div>
      </div>

      {/* Phones and tablets: image below the text */}
      {techImage?.url ? (
        <div className="relative aspect-[16/10] w-full lg:hidden">
          <Image src={techImage.url} alt={techImage.alt ?? ''} fill sizes="100vw" className="object-cover" />
        </div>
      ) : null}
    </section>
  )
}

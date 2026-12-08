import Image from 'next/image'
import Link from 'next/link'

import type { Homepage } from '@/sanity/lib/types'
import { CheckCircleIcon, LayersIcon } from './icons'

type HomeTechnologyProps = Pick<
  Homepage,
  'techEyebrow' | 'techHeading' | 'techText' | 'techPoints' | 'techButton' | 'techImage'
>

// Band colour; matches the dark background of the laptop image.
const BAND = '#000f11'

// "OpenJ*Cockpit*" → "OpenJ" + teal "Cockpit"
function splitHighlight(text: string) {
  const match = text.match(/^(.*?)\*(.+?)\*(.*)$/)
  return match ? { start: match[1], highlight: match[2], end: match[3] } : { start: text, highlight: '', end: '' }
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round">
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z" />
    </svg>
  )
}

function SlidersIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
      <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
      <circle cx="15" cy="6" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  )
}

// One icon per point, in order; extra points get a check mark.
const pointIcons = [LayersIcon, ShieldIcon, SlidersIcon]

// Dark band about OpenJCockpit: text + icon list on the left, laptop with
// the dashboard on the right. Content comes from the Homepage document.
export function HomeTechnology({ techEyebrow, techHeading, techText, techPoints, techButton, techImage }: HomeTechnologyProps) {
  if (!techHeading) return null
  const { start, highlight, end } = splitHighlight(techHeading)

  return (
    <section className="relative isolate overflow-hidden text-white" style={{ backgroundColor: BAND }}>
      {techImage?.url ? (
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[70%] lg:block">
          {/* Laptop anchored bottom-right, like in the design */}
          <Image src={techImage.url} alt="" fill sizes="70vw" className="object-contain object-[right_bottom]" />
          {/* Soft fade on the left edge so the image blends into the band */}
          <div className="absolute inset-y-0 -left-px w-1/4" style={{ backgroundImage: `linear-gradient(to right, ${BAND}, transparent)` }} />
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24 2xl:max-w-[min(94vw,2200px)]">
        <div className="max-w-md">
          {techEyebrow ? (
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
              <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
              {techEyebrow}
            </p>
          ) : null}
          <h2 className="mt-5 text-5xl font-bold tracking-tight sm:text-6xl">
            {start}
            {highlight ? <span className="text-accent">{highlight}</span> : null}
            {end}
          </h2>
          {techText ? <p className="mt-5 text-xl leading-snug text-white/70">{techText}</p> : null}

          {techPoints?.length ? (
            <ul className="mt-8 space-y-4">
              {techPoints.map((point, index) => {
                const Icon = pointIcons[index] ?? CheckCircleIcon
                return (
                  <li key={point} className="flex items-center gap-4 text-lg">
                    <Icon className="h-7 w-7 shrink-0 text-accent" />
                    {point}
                  </li>
                )
              })}
            </ul>
          ) : null}

          {techButton?.label && techButton.url ? (
            <Link
              href={techButton.url}
              className="group mt-10 inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-4 text-lg font-semibold text-white transition hover:brightness-110"
            >
              {techButton.label}
              <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </Link>
          ) : null}
        </div>
      </div>

      {/* Phones and tablets: image below the text */}
      {techImage?.url ? (
        <div className="relative aspect-[2/1] w-full lg:hidden">
          <Image src={techImage.url} alt={techImage.alt ?? ''} fill sizes="100vw" className="object-contain" />
        </div>
      ) : null}
    </section>
  )
}

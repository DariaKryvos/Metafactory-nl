import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import type { HomeCard, Homepage } from '@/sanity/lib/types'

type HomeExpertiseProps = Pick<Homepage, 'expertiseHeading' | 'expertiseText' | 'expertiseImageUrl'> & {
  cards: HomeCard[] | null
}

// Thin-line icons (teal) shown before each button label.
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-8 w-8 text-primary',
  'aria-hidden': true,
}

const icons: Record<string, ReactNode> = {
  // Stacked layers
  layers: (
    <svg {...iconProps}>
      <path d="M12 3 3 7.5 12 12l9-4.5z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  ),
  // Group of people
  people: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="5" cy="9.5" r="2.2" />
      <path d="M1.5 18a4 4 0 0 1 5-3.4" />
      <circle cx="19" cy="9.5" r="2.2" />
      <path d="M22.5 18a4 4 0 0 0-5-3.4" />
    </svg>
  ),
  // Speedometer
  gauge: (
    <svg {...iconProps}>
      <path d="M3.5 17a9 9 0 1 1 17 0" />
      <path d="m12 14 4-5" />
      <circle cx="12" cy="14" r="1.2" />
      <path d="M6 12.5h1M17 12.5h1M12 6.5v1" />
    </svg>
  ),
}

// Pick the icon from the card title; unknown titles get no icon.
function iconFor(title: string) {
  const t = title.toLowerCase()
  if (t.includes('consult')) return icons.layers
  if (t.includes('werk')) return icons.people
  if (t.includes('cockpit')) return icons.gauge
  return null
}

// Full-width photo section with a centred heading, text and the card links
// as white pill buttons.
export function HomeExpertise({ expertiseHeading, expertiseText, expertiseImageUrl, cards }: HomeExpertiseProps) {
  if (!expertiseHeading) return null

  return (
    <section className="relative isolate overflow-hidden bg-background">
      {expertiseImageUrl ? (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src={expertiseImageUrl} alt="" fill sizes="100vw" className="object-cover object-center" />
          {/* Blue tint (keeps the photo's light and shadow, swaps its colour),
              then a dark layer that is strongest in the middle behind the text */}
          <div className="absolute inset-0 bg-[#0e3a66] mix-blend-color" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,8,11,0.75),rgba(5,8,11,0.45)_60%,rgba(5,8,11,0.7))]" />
        </div>
      ) : null}

      <div className="mx-auto flex min-h-[44rem] w-full max-w-[1360px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <h2 className="text-4xl font-normal tracking-tight text-white sm:text-5xl lg:text-6xl">
          {expertiseHeading}
        </h2>

        {expertiseText ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{expertiseText}</p>
        ) : null}

        {cards?.length ? (
          <ul className="mt-14 flex flex-wrap justify-center gap-6">
            {cards.map((card) => (
              <li key={card._key}>
                <Link
                  href={card.url}
                  className="group inline-flex min-w-72 items-center justify-center gap-5 rounded-full bg-white px-10 py-5 text-xl font-semibold text-[#0b1736] shadow-lg transition hover:bg-accent"
                >
                  {iconFor(card.title)}
                  {card.title}
                  <span aria-hidden="true" className="transition group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}

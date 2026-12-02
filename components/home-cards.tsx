import Image from 'next/image'
import Link from 'next/link'

import type { HomeCard } from '@/sanity/lib/types'

// White panel at the bottom of the card with a curved top edge, plus a teal
// swoosh rising to the bottom-right corner. preserveAspectRatio="none" lets
// the shape stretch with the card width.
function CardWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 110"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[45%] w-full"
    >
      <defs>
        <linearGradient id="card-swoosh" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-primary)" stopOpacity="0" />
          <stop offset="0.6" stopColor="var(--color-primary)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--color-primary)" />
        </linearGradient>
      </defs>
      {/* White panel: flat on the left, curving up towards the top-right */}
      <path d="M0 40 C140 40 230 46 300 28 C345 16 375 6 400 0 L400 110 L0 110 Z" fill="white" />
      {/* Teal swoosh: thin in the middle, widening as it rises to the right edge */}
      <path d="M170 110 C270 108 340 70 400 22 L400 52 C345 88 280 110 170 110 Z" fill="url(#card-swoosh)" />
    </svg>
  )
}

function Card({ card }: { card: HomeCard }) {
  return (
    <Link
      href={card.url}
      className="group relative block aspect-[8/5] overflow-hidden rounded-3xl bg-slate-200 shadow-lg ring-1 ring-black/5"
    >
      {card.image?.url ? (
        <Image
          src={card.image.url}
          alt={card.image.alt ?? ''}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      ) : null}

      <CardWave />

      <h3 className="absolute bottom-5 left-6 text-2xl font-bold text-[#0b1736] sm:text-3xl">
        {card.title}
      </h3>

      <span
        aria-hidden="true"
        className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-primary text-lg text-white shadow-md transition group-hover:bg-secondary"
      >
        ↗
      </span>
    </Link>
  )
}

export function HomeCards({ cards }: { cards: HomeCard[] | null }) {
  if (!cards?.length) return null

  return (
    <section className="mx-auto w-full max-w-[1360px] px-4 2xl:max-w-[min(94vw,2200px)] pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-16">
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <Card key={card._key} card={card} />
        ))}
      </div>
    </section>
  )
}

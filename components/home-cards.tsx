import Image from 'next/image'
import Link from 'next/link'

import type { HomeCard } from '@/sanity/lib/types'
import { iconByName, iconForTitle } from './icons'
import { SectionHeading } from './section-heading'

// White card: photo on top, then icon, title, short description and a
// link text with an arrow. The whole card is clickable.
function Card({ card }: { card: HomeCard }) {
  return (
    <Link
      href={card.url}
      className="group flex flex-col overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[2/1] bg-slate-200">
        {card.image?.url ? (
          <Image
            src={card.image.url}
            alt={card.image.alt ?? ''}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-8 pb-8 pt-6">
        {/* Icon chosen in Sanity, otherwise picked from the title */}
        <span className="text-accent">{iconByName(card.icon) ?? iconForTitle(card.title)}</span>
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground">{card.title}</h3>
        {card.description ? (
          <p className="mt-3 leading-relaxed text-foreground/70">{card.description}</p>
        ) : null}
        {card.linkLabel ? (
          <span className="mt-auto inline-flex items-center gap-3 pt-6 font-semibold text-foreground">
            {card.linkLabel}
            <span aria-hidden="true" className="transition group-hover:translate-x-1">
              →
            </span>
          </span>
        ) : null}
      </div>
    </Link>
  )
}

type HomeCardsProps = {
  cards: HomeCard[] | null
  // Optional heading above the cards (used on the consultancy page)
  eyebrow?: string | null
  heading?: string | null
}

export function HomeCards({ cards, eyebrow, heading }: HomeCardsProps) {
  if (!cards?.length) return null

  return (
    <section className="mx-auto w-full max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:max-w-[min(94vw,2200px)]">
      {eyebrow || heading ? (
        <div className="mb-10">
          <SectionHeading eyebrow={eyebrow} heading={heading} />
        </div>
      ) : null}
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <Card key={card._key} card={card} />
        ))}
      </div>
    </section>
  )
}

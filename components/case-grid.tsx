import Image from 'next/image'
import Link from 'next/link'

import type { CaseItem, LinkValue } from '@/sanity/lib/types'
import { SectionHeading } from './section-heading'

type CaseGridProps = {
  eyebrow: string | null
  heading: string | null
  allLink: LinkValue
  cases: CaseItem[] | null
}

// Two wide photo cards with the case label and title on a dark fade.
export function CaseGrid({ eyebrow, heading, allLink, cases }: CaseGridProps) {
  if (!cases?.length) return null

  return (
    <section className="mx-auto w-full max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20 2xl:max-w-[min(94vw,2200px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={eyebrow} heading={heading} />
        {allLink?.label && allLink.url ? (
          <Link href={allLink.url} className="group inline-flex items-center gap-3 font-semibold text-foreground hover:text-accent">
            {allLink.label}
            <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
          </Link>
        ) : null}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cases.map((item) => (
          <Link
            key={item._key}
            href={item.url}
            // Fixed min height on smaller screens; the wide 10/4 shape only from xl.
            // (aspect-ratio + min-height together made the card wider than the screen.)
            className="group relative isolate flex min-h-60 min-w-0 flex-col xl:aspect-[10/4] justify-end overflow-hidden rounded-md bg-[#0e1726] p-7 text-white"
          >
            {item.image?.url ? (
              <Image
                src={item.image.url}
                alt={item.image.alt ?? ''}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="-z-20 object-cover object-right transition duration-500 group-hover:scale-105"
              />
            ) : null}
            {/* Dark fade from the left so the text stays readable */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0e1726]/90 via-[#0e1726]/50 to-transparent" />

            {item.label ? (
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/90">{item.label}</p>
            ) : null}
            <h3 className="mt-2 max-w-sm pr-12 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{item.title}</h3>

            <span
              aria-hidden="true"
              className="absolute bottom-7 right-7 grid h-10 w-10 place-items-center rounded-sm border border-white/70 transition group-hover:bg-white group-hover:text-[#0e1726]"
            >
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

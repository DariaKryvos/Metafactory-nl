import Image from 'next/image'
import Link from 'next/link'

import { LayersIcon } from './icons'

// Closing banner on /blogs: a light Consultancy panel on the left and a
// dark OpenJCockpit panel on the right, split by a slanted edge.
export function BlogCta() {
  return (
    <section className="relative isolate overflow-hidden bg-surface-teal lg:mt-8">
      {/* Dark right half (desktop) with a team photo from metafactory.nl */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] lg:block [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
        <Image src="/images/blog-cta-team.jpg" alt="" fill sizes="58vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a31] via-[#0b2a31]/90 to-[#0b2a31]/60" />
      </div>

      <div className="mx-auto grid w-full max-w-[1360px] lg:grid-cols-2 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        <div className="px-4 py-14 sm:px-6 lg:px-0 lg:py-16 lg:pr-16">
          <p className="flex items-center gap-3 text-lg font-semibold text-foreground">
            <LayersIcon className="h-8 w-8 text-accent" />
            Consultancy
          </p>
          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-foreground">
            Technische uitdagingen?
            <br />
            Wij denken mee.
          </h2>
          <p className="mt-3 max-w-sm leading-relaxed text-foreground/75">
            Ervaren engineers en AI-expertise voor jouw organisatie.
          </p>
          <Link
            href="/consultancy"
            className="mt-7 inline-flex items-center gap-3 rounded-sm bg-secondary px-6 py-3 font-semibold text-white transition hover:brightness-110"
          >
            Ontdek Consultancy <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="relative isolate bg-[#0b2a31] px-4 py-14 text-white sm:px-6 lg:bg-transparent lg:py-16 lg:pl-24 lg:pr-0">
          <p className="flex items-center gap-3 text-lg font-semibold">
            <Image src="/logos/metafactory-mark-teal.png" alt="" width={36} height={36} className="h-8 w-auto" />
            OpenJCockpit
          </p>
          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight">
            Ontwikkel software
            <br />
            slimmer, sneller en met AI.
          </h2>
          <p className="mt-3 max-w-sm leading-relaxed text-white/80">
            Onze technologie voor een nieuw ontwikkelproces.
          </p>
          <Link
            href="/openjcockpit"
            className="mt-7 inline-flex items-center gap-3 rounded-sm border border-white/80 px-6 py-3 font-semibold transition hover:bg-white hover:text-[#0b2a31]"
          >
            Ontdek OpenJCockpit <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

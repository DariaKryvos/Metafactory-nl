import { ClientLogos } from '@/components/client-logos'
import { HomeCards } from '@/components/home-cards'
import { HomeCta } from '@/components/home-cta'
import { HomeHero } from '@/components/home-hero'
import { HomeTechnology } from '@/components/home-technology'
import { getHomepage } from '@/sanity/lib/data'

// Not on the homepage right now, but ready to re-use:
// components/home-quote.tsx (CEO quote) and
// components/home-expertise.tsx (space-station photo section).

export default async function Home() {
  const homepage = await getHomepage()

  if (!homepage) {
    return (
      <p className="mx-auto max-w-6xl px-4 py-16 text-slate-600 sm:px-6">
        No homepage content yet. Publish the Homepage document in the Studio.
      </p>
    )
  }

  return (
    <>
      <HomeHero {...homepage} />
      <ClientLogos />
      <HomeCards cards={homepage.cards} />
      <HomeTechnology {...homepage} />
      <HomeCta {...homepage} />
    </>
  )
}

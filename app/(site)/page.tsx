import { HomeCards } from '@/components/home-cards'
import { HomeHero } from '@/components/home-hero'
import { getHomepage } from '@/sanity/lib/data'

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
      <HomeCards cards={homepage.cards} />
    </>
  )
}

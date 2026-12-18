import type { Metadata } from 'next'

import { JoinBanner, OverOnsHero, Pillars, TeamGrid } from '@/components/over-ons'
import { getAboutPage, getTeam } from '@/sanity/lib/data'
import { seoMetadata } from '@/sanity/lib/seo'

// Title and description for search engines: the SEO tab of the
// "Over ons page" document in the Studio.
export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata((await getAboutPage())?.seo)
}

// /over-ons — everything comes from Sanity: texts and photos from the
// "Over ons page" document, the people from "Team" (sorted by Display Order).
export default async function OverOnsPage() {
  const [page, team] = await Promise.all([getAboutPage(), getTeam()])
  if (!page) return null

  return (
    <>
      <OverOnsHero page={page} />
      <Pillars page={page} />
      <TeamGrid page={page} team={team} />
      <JoinBanner page={page} />
    </>
  )
}

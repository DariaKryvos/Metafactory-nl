import type { Metadata } from 'next'

import { JoinBanner, OverOnsHero, Pillars, TeamGrid } from '@/components/over-ons'
import { getTeam } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Over ons | MetaFactory',
  description:
    'Het MetaFactory team: een bijzondere mix van professionals, thuis in softwareontwikkeling, operational excellence, gebruikersgerichte aanpak en co-creatie.',
}

// /over-ons — team members come from Sanity (Team, sorted by Display Order).
// Hero, pillars and banner text is fixed for now (from metafactory.nl/over-ons).
export default async function OverOnsPage() {
  const team = await getTeam()

  return (
    <>
      <OverOnsHero />
      <Pillars />
      <TeamGrid team={team} />
      <JoinBanner />
    </>
  )
}

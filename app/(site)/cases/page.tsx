import type { Metadata } from 'next'

import { CaseGridSection } from '@/components/cases'
import { JoinBanner } from '@/components/over-ons'
import { PageHero } from '@/components/page-hero'
import { getCases } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Cases | MetaFactory',
  description:
    'Cases van MetaFactory: van event management voor GP Elite tot next-gen automatisering voor dealerbedrijven en procesanalyse voor Tachyon Motorsport.',
}

// /cases — case studies come from Sanity (Case Studies, sorted by Display
// Order). Hero text is fixed for now; the closing banner is the same
// "Word jij onze nieuwe collega?" banner as on /over-ons.
export default async function CasesPage() {
  const cases = await getCases()

  return (
    <>
      <PageHero
        eyebrow="Cases"
        heading="Software die het verschil"
        highlight="maakt."
        text="Een selectie van projecten waarin we samen met klanten processen hebben verbeterd, systemen hebben ontwikkeld en onafhankelijk hebben geadviseerd."
        image={{ src: '/images/cases-hero.png', alt: 'Raceauto’s van GP Elite op het circuit' }}
        imagePosition="70% 50%"
        tall
      />
      <CaseGridSection cases={cases} />
      <JoinBanner />
    </>
  )
}

import type { Metadata } from 'next'

import { CaseGridSection } from '@/components/cases'
import { PageHero } from '@/components/page-hero'
import { SplitCta } from '@/components/split-cta'
import { getCases } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Cases | MetaFactory',
  description:
    'Cases van MetaFactory: van event management voor GP Elite tot next-gen automatisering voor dealerbedrijven en procesanalyse voor Tachyon Motorsport.',
}

// /cases — case studies come from Sanity (Case Studies, sorted by Display
// Order). Hero and closing section text is fixed for now.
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
      />
      <CaseGridSection cases={cases} />
      <SplitCta
        eyebrow="Contact"
        heading="Wat is jouw uitdaging?"
        text="Wat je uitdaging ook is, we kunnen je helpen om snel een betrouwbare oplossing te bieden die precies past bij je specifieke doel."
        button={{ label: 'Plan een gesprek', href: '/contact' }}
        image={{
          src: '/images/over-ons-team.jpg',
          alt: "Collega's van MetaFactory aan het werk op kantoor",
          position: '70% 45%',
          mobilePosition: '65% 45%',
        }}
      />
    </>
  )
}

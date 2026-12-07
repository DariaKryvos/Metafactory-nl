import type { Metadata } from 'next'

import { ApproachSteps } from '@/components/approach-steps'
import { CaseGrid } from '@/components/case-grid'
import { ClientLogos } from '@/components/client-logos'
import { CtaBanner } from '@/components/cta-banner'
import { HomeCards } from '@/components/home-cards'
import { HomeHero } from '@/components/home-hero'
import { getConsultancyPage } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Consultancy | MetaFactory',
  description: 'Ervaren engineers, moderne technologie en AI voor kritieke systemen.',
}

// /consultancy — content comes from the "Consultancy page" document in the
// Studio. The hero, logo bar and cards are the same components as on the
// homepage; approach, cases and the closing banner are consultancy-specific.
export default async function ConsultancyPage() {
  const page = await getConsultancyPage()

  if (!page) {
    return (
      <p className="mx-auto max-w-6xl px-4 py-16 text-slate-600 sm:px-6">
        No content yet. Publish the Consultancy page document in the Studio.
      </p>
    )
  }

  return (
    <>
      <HomeHero {...page} />
      <ClientLogos label={page.trustLabel} />
      <HomeCards cards={page.expertiseCards} eyebrow={page.expertiseEyebrow} heading={page.expertiseHeading} />
      <ApproachSteps
        eyebrow={page.approachEyebrow}
        heading={page.approachHeading}
        text={page.approachText}
        steps={page.approachSteps}
      />
      <CaseGrid eyebrow={page.casesEyebrow} heading={page.casesHeading} allLink={page.casesLink} cases={page.cases} />
      <CtaBanner heading={page.ctaHeading} text={page.ctaText} button={page.ctaButton} imageUrl={page.ctaImageUrl} />
    </>
  )
}

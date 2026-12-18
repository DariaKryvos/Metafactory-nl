import type { Metadata } from 'next'

import { CaseGridSection } from '@/components/cases'
import { JoinBanner } from '@/components/over-ons'
import { PageHero } from '@/components/page-hero'
import { getAboutPage, getCases, getCasesPage } from '@/sanity/lib/data'
import { seoMetadata } from '@/sanity/lib/seo'
import { focusPosition } from '@/sanity/lib/image'

// Title and description for search engines: the SEO tab of the
// "Cases page" document in the Studio.
export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata((await getCasesPage())?.seo)
}

// /cases — everything comes from Sanity: the banner from the "Cases page"
// document, the cases from "Case Studies" (sorted by Display Order), and the
// closing "Word jij onze nieuwe collega?" banner from the "Over ons page".
export default async function CasesPage() {
  const [page, cases, about] = await Promise.all([getCasesPage(), getCases(), getAboutPage()])

  return (
    <>
      {page?.heroHeading ? (
        <PageHero
          eyebrow={page.heroEyebrow ?? ''}
          heading={page.heroHeading}
          highlight={page.heroHighlight ?? undefined}
          text={page.heroText ?? ''}
          image={page.heroImage?.url ? { src: page.heroImage.url, alt: page.heroImage.alt ?? '' } : undefined}
          imagePosition={focusPosition(page.heroImage)}
          tall
        />
      ) : null}
      <CaseGridSection cases={cases} linkLabel={page?.cardLinkLabel} />
      {about ? <JoinBanner page={about} /> : null}
    </>
  )
}

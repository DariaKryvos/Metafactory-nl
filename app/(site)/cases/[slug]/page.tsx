import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CaseChallenge, CaseGridSection, CaseResult, Tags } from '@/components/cases'
import { PageHero } from '@/components/page-hero'
import { SplitCta } from '@/components/split-cta'
import { getCase, getCaseSlugs, getCasesPage } from '@/sanity/lib/data'
import { focusPosition } from '@/sanity/lib/image'
import { seoMetadata } from '@/sanity/lib/seo'

// Prerender every case. New cases published later are rendered on their
// first request.
export async function generateStaticParams() {
  const slugs = await getCaseSlugs()
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: '__none__' }]
}

export async function generateMetadata({ params }: PageProps<'/cases/[slug]'>): Promise<Metadata> {
  const item = await getCase((await params).slug)
  if (!item) return {}
  // The case's SEO tab wins; otherwise client + title and the short description
  const seo = seoMetadata(item.seo)
  return {
    title: seo.title ?? `${item.client}: ${item.title}`,
    description: seo.description ?? item.shortDescription ?? undefined,
    openGraph: item.coverImage?.url ? { images: [item.coverImage.url] } : undefined,
  }
}

// /cases/[slug] — one case study from Sanity: hero, challenge with client
// quote, result with highlights, the other cases and a closing section. The
// labels and the closing banner come from the "Cases page" document.
export default async function CasePage({ params }: PageProps<'/cases/[slug]'>) {
  const [item, page] = await Promise.all([getCase((await params).slug), getCasesPage()])
  if (!item) notFound()

  const cta = page?.ctaHeading && page.ctaImage?.url ? page : null

  return (
    <>
      <PageHero
        eyebrow={page?.caseEyebrow ? `${page.caseEyebrow} / ${item.client}` : item.client}
        heading={item.title}
        text={item.shortDescription ?? ''}
        image={item.coverImage?.url ? { src: item.coverImage.url, alt: item.coverImage.alt ?? '' } : undefined}
        imagePosition="60% 50%"
      >
        <div className="flex flex-col gap-6">
          <Tags tags={item.tags} light />
          {page?.backLabel ? (
            <Link href="/cases" className="text-sm font-semibold text-foreground/70 hover:text-accent">
              {page.backLabel}
            </Link>
          ) : null}
        </div>
      </PageHero>
      <CaseChallenge item={item} label={page?.challengeLabel} />
      <CaseResult item={item} label={page?.resultLabel} />
      <CaseGridSection cases={item.others} heading={page?.moreHeading} linkLabel={page?.cardLinkLabel} />
      {cta?.ctaHeading && cta.ctaImage?.url ? (
        <SplitCta
          eyebrow={cta.ctaEyebrow ?? ''}
          heading={cta.ctaHeading}
          text={cta.ctaText ?? ''}
          button={cta.ctaButton?.label && cta.ctaButton.url ? { label: cta.ctaButton.label, href: cta.ctaButton.url } : undefined}
          image={{
            src: cta.ctaImage.url,
            alt: cta.ctaImage.alt ?? '',
            position: focusPosition(cta.ctaImage),
            mobilePosition: focusPosition(cta.ctaImage),
          }}
        />
      ) : null}
    </>
  )
}

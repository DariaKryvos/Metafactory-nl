import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CaseChallenge, CaseGridSection, CaseResult, Tags } from '@/components/cases'
import { PageHero } from '@/components/page-hero'
import { SplitCta } from '@/components/split-cta'
import { getCase, getCaseSlugs } from '@/sanity/lib/data'

// Prerender every case. New cases published later are rendered on their
// first request.
export async function generateStaticParams() {
  const slugs = await getCaseSlugs()
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: '__none__' }]
}

export async function generateMetadata({ params }: PageProps<'/cases/[slug]'>): Promise<Metadata> {
  const item = await getCase((await params).slug)
  if (!item) return {}
  return {
    title: `${item.client}: ${item.title} | MetaFactory`,
    description: item.shortDescription ?? undefined,
    openGraph: item.coverImage?.url ? { images: [item.coverImage.url] } : undefined,
  }
}

// /cases/[slug] — one case study from Sanity: hero, challenge with client
// quote, result with highlights, the other cases and a closing section.
export default async function CasePage({ params }: PageProps<'/cases/[slug]'>) {
  const item = await getCase((await params).slug)
  if (!item) notFound()

  return (
    <>
      <PageHero
        eyebrow={`Case / ${item.client}`}
        heading={item.title}
        text={item.shortDescription ?? ''}
        image={{ src: item.coverImage?.url ?? '/images/cases-hero.png', alt: item.coverImage?.alt ?? '' }}
        imagePosition="60% 50%"
      >
        <div className="flex flex-col gap-6">
          <Tags tags={item.tags} light />
          <Link href="/cases" className="text-sm font-semibold text-foreground/70 hover:text-accent">
            ← Alle cases
          </Link>
        </div>
      </PageHero>
      <CaseChallenge item={item} />
      <CaseResult item={item} />
      <CaseGridSection cases={item.others} heading="Meer cases" />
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

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import {
  EXPERTISES,
  ExpertiseHero,
  ExpertiseMore,
  ExpertiseReasons,
  ExpertiseServices,
  getExpertise,
} from '@/components/expertise'

// /consultancy/[slug] — one page per expertise card on /consultancy
// (software-engineering, java-development, ai-software-engineering).
// Content lives in components/expertise.tsx.
export function generateStaticParams() {
  return EXPERTISES.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<'/consultancy/[slug]'>): Promise<Metadata> {
  const item = getExpertise((await params).slug)
  if (!item) return {}
  return {
    title: `${item.title} | MetaFactory`,
    description: item.summary,
  }
}

export default async function ExpertisePage({ params }: PageProps<'/consultancy/[slug]'>) {
  const item = getExpertise((await params).slug)
  if (!item) notFound()

  return (
    <>
      <ExpertiseHero item={item} />
      <ExpertiseServices item={item} />
      <ExpertiseReasons item={item} />
      <ExpertiseMore item={item} />
    </>
  )
}

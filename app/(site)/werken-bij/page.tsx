import type { Metadata } from 'next'

import { OpenApplication, VacancyList, WerkenBijHero } from '@/components/werken-bij'
import { getCareersPage, getVacancies } from '@/sanity/lib/data'
import { seoMetadata } from '@/sanity/lib/seo'

// Title and description for search engines: the SEO tab of the
// "Werken bij page" document in the Studio.
export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata((await getCareersPage())?.seo)
}

// /werken-bij — everything comes from Sanity: texts and photo from the
// "Werken bij page" document, the vacancies from "Vacancies" (only "Active").
export default async function WerkenBijPage() {
  const [page, vacancies] = await Promise.all([getCareersPage(), getVacancies()])
  if (!page) return null

  return (
    <>
      <WerkenBijHero page={page} vacancyCount={vacancies.length} />
      <VacancyList page={page} vacancies={vacancies} />
      <OpenApplication page={page} />
    </>
  )
}

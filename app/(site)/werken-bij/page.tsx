import type { Metadata } from 'next'

import { OpenApplication, VacancyList, WerkenBijHero } from '@/components/werken-bij'
import { getVacancies } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Werken bij | MetaFactory',
  description:
    'Werk met ervaren engineers aan complexe softwareoplossingen en ontdek hoe AI het softwareontwikkelproces verandert.',
}

// /werken-bij — vacancies come from Sanity (Vacancies; only "Active" ones).
// Hero and closing panel text is fixed for now.
export default async function WerkenBijPage() {
  const vacancies = await getVacancies()

  return (
    <>
      <WerkenBijHero vacancyCount={vacancies.length} />
      <VacancyList vacancies={vacancies} />
      <OpenApplication />
    </>
  )
}

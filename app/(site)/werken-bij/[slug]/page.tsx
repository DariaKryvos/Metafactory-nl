import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Eyebrow } from '@/components/eyebrow'
import { RichText } from '@/components/rich-text'
import { TextWithPhoneLinks } from '@/components/phone-text'
import { OpenApplication, applicationMail, employmentLabel } from '@/components/werken-bij'
import { getCareersPage, getVacancy, getVacancySlugs } from '@/sanity/lib/data'

// Prerender every active vacancy. With Cache Components at least one param
// is required, so a placeholder is used when there are no vacancies.
export async function generateStaticParams() {
  const slugs = await getVacancySlugs()
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: '__none__' }]
}

export async function generateMetadata({ params }: PageProps<'/werken-bij/[slug]'>): Promise<Metadata> {
  const vacancy = await getVacancy((await params).slug)
  if (!vacancy) return {}
  return {
    title: vacancy.title,
    description: vacancy.shortDescription ?? undefined,
  }
}

// /werken-bij/[slug] — one vacancy from Sanity (Vacancies, active only). The
// labels, apply box and "open sollicitatie" panel come from the
// "Werken bij page" document.
export default async function VacancyPage({ params }: PageProps<'/werken-bij/[slug]'>) {
  const [vacancy, page] = await Promise.all([getVacancy((await params).slug), getCareersPage()])
  if (!vacancy) notFound()

  const tags = [employmentLabel(vacancy.employmentType), vacancy.location, vacancy.department].filter(
    (t): t is string => Boolean(t),
  )

  // The vacancy's own application link, otherwise an e-mail to the address from the Studio
  const applyUrl = vacancy.applicationUrl ?? (page ? applicationMail(page, vacancy.title) : null)
  const closing = vacancy.closingDate
    ? new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(vacancy.closingDate))
    : null

  return (
    <>
      <header className="bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          {page?.backLabel ? (
            <Link href="/werken-bij#vacatures" className="text-sm font-medium text-foreground/70 hover:text-accent">
              {page.backLabel}
            </Link>
          ) : null}
          {page?.vacancyEyebrow ? <Eyebrow className="mt-8">{page.vacancyEyebrow}</Eyebrow> : null}
          <h1 className="mt-5 text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            {vacancy.title}
          </h1>
          {vacancy.shortDescription ? (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/75">{vacancy.shortDescription}</p>
          ) : null}
          <div className="mt-7 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <span key={tag} className="rounded bg-white/70 dark:bg-white/10 px-2.5 py-1 text-sm text-foreground/80">{tag}</span>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8 lg:py-16">
        <div className="min-w-0">
          <RichText value={vacancy.body} />
        </div>

        {/* Sticky apply box */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-foreground/10 bg-card p-7">
            {page?.applyHeading ? <p className="text-lg font-semibold text-foreground">{page.applyHeading}</p> : null}
            {page?.applyText ? (
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                <TextWithPhoneLinks text={page.applyText} />
              </p>
            ) : null}
            {closing && page?.closingDateLabel ? (
              <p className="mt-3 text-sm text-foreground/70">
                {page.closingDateLabel} {closing}.
              </p>
            ) : null}
            {applyUrl && page?.applyButtonLabel ? (
              <a
                href={applyUrl}
                className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded bg-foreground px-6 py-3.5 font-semibold text-background transition hover:bg-foreground/85"
              >
                {page.applyButtonLabel} <span aria-hidden="true">↗</span>
              </a>
            ) : null}

            {vacancy.requirements?.length ? (
              <div className="mt-8 border-t border-foreground/10 pt-6">
                {page?.summaryHeading ? (
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground/70">{page.summaryHeading}</p>
                ) : null}
                <ul className="mt-4 space-y-2.5">
                  {vacancy.requirements.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-foreground/80">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </aside>
      </div>

      {page ? <OpenApplication page={page} /> : null}
    </>
  )
}

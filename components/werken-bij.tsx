import Image from 'next/image'
import Link from 'next/link'

import type { CareersPage, VacancyListItem } from '@/sanity/lib/types'
import { Eyebrow } from './eyebrow'
import { iconByName } from './icons'
import { TextWithPhoneLinks } from './phone-text'

// Building blocks of /werken-bij (hero with vacancy count, the vacancy list,
// the "open sollicitatie" panel) and the apply box text used on every
// vacancy page. All texts and the photo come from Sanity ("Werken bij page"
// document, vacancies from "Vacancies"); a block without content is left out.

// Labels for the vacancy's employment type (Sanity option values)
const employmentLabels: Record<NonNullable<VacancyListItem['employmentType']>, string> = {
  'Full-time': 'Fulltime',
  'Part-time': 'Parttime',
  'Freelance / Contract': 'Freelance',
  Internship: 'Stage',
}

export function employmentLabel(type: string | null | undefined) {
  return type ? (employmentLabels[type as keyof typeof employmentLabels] ?? type) : null
}

// mailto: link for applications (address from the Studio)
export function applicationMail(page: CareersPage, subject?: string) {
  if (!page.applicationEmail) return null
  return `mailto:${page.applicationEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
}


function ArrowUpRight({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

// ── Hero ────────────────────────────────────────────────────────────────

export function WerkenBijHero({ page, vacancyCount }: { page: CareersPage; vacancyCount: number }) {
  if (!page.heroHeading) return null

  const image = page.heroImage?.url ? page.heroImage : null
  // Phones: focus point from the hotspot set in the Studio
  const mobilePosition = image?.hotspot
    ? `${Math.round(image.hotspot.x * 100)}% ${Math.round(image.hotspot.y * 100)}%`
    : undefined

  return (
    // Same tall desktop height as the PageHero `tall` option (Cases, Blogs, Over ons)
    <section className="relative isolate overflow-hidden bg-surface lg:flex lg:min-h-[min(720px,80vh)] lg:items-center">
      {/* Desktop: photo on the right, fading into the background on the left */}
      {image?.url ? (
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[72%] lg:block">
          <Image src={image.url} alt="" fill sizes="72vw" fetchPriority="high" className="object-cover object-right dark:opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface from-10% via-surface/50 via-40% to-transparent to-70%" />
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1360px] px-4 pb-14 pt-14 sm:px-6 lg:px-8 lg:py-24 2xl:max-w-[min(94vw,2200px)]">
        <div className="max-w-xl">
          {page.heroEyebrow ? <Eyebrow>{page.heroEyebrow}</Eyebrow> : null}
          <h1 className="mt-8 text-5xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-6xl">
            {page.heroHeading}
            {page.heroHighlight ? (
              <>
                {' '}
                <span className="text-accent">{page.heroHighlight}</span>
              </>
            ) : null}
          </h1>
          {page.heroText ? <p className="mt-7 max-w-lg text-lg leading-relaxed text-foreground/75">{page.heroText}</p> : null}
          {page.vacanciesLabel ? (
            <a href="#vacatures" className="mt-12 inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/80 hover:text-accent">
              {page.vacanciesLabel}
              <span className="grid h-8 min-w-8 place-items-center rounded bg-accent/15 px-2 text-sm tracking-normal text-foreground">
                {vacancyCount}
              </span>
            </a>
          ) : null}
        </div>
      </div>

      {/* Phones and tablets: photo below the text */}
      {image?.url ? (
        <div className="relative aspect-[16/9] w-full lg:hidden">
          <Image src={image.url} alt={image.alt ?? ''} fill sizes="100vw" className="object-cover" style={{ objectPosition: mobilePosition }} />
        </div>
      ) : null}
    </section>
  )
}

// ── Vacancy list ────────────────────────────────────────────────────────

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-foreground/[0.06] px-2.5 py-1 text-sm text-foreground/80">{children}</span>
}

function VacancyRow({ title, href, newLabel, tags, external }: {
  title: string
  href: string
  // Badge text, only for vacancies marked "Is new"
  newLabel?: string | null
  tags: string[]
  external?: boolean
}) {
  return (
    <li className="group relative border-b border-foreground/10 last:border-b-0">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 py-7 sm:flex-nowrap sm:pl-2">
        <span aria-hidden="true" className="hidden h-2 w-2 shrink-0 rounded-full bg-accent/60 sm:block" />
        {/* Phones: title on its own line, tags + arrow below it */}
        <div className="flex min-w-0 flex-1 basis-full flex-wrap items-center gap-x-6 gap-y-2 sm:basis-0">
          <h3 className="text-xl font-medium text-foreground transition group-hover:text-accent">
            {external ? (
              <a href={href} className="after:absolute after:inset-0 after:content-['']">{title}</a>
            ) : (
              <Link href={href} className="after:absolute after:inset-0 after:content-['']">{title}</Link>
            )}
          </h3>
          {newLabel ? (
            <span className="rounded bg-accent/15 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">{newLabel}</span>
          ) : null}
        </div>
        <div className="flex w-full items-center gap-4 sm:w-auto">
          {tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          <ArrowUpRight className="ml-auto h-6 w-6 sm:ml-6 text-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
      </div>
    </li>
  )
}

export function VacancyList({ page, vacancies }: { page: CareersPage; vacancies: VacancyListItem[] }) {
  const openMail = applicationMail(page, page.openRowTitle ?? undefined)

  return (
    <section id="vacatures" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pt-10 sm:px-6 lg:px-8">
      {page.vacanciesLabel ? <h2 className="sr-only">{page.vacanciesLabel}</h2> : null}
      <ul>
        {vacancies.map((vacancy) => (
          <VacancyRow
            key={vacancy._id}
            title={vacancy.title}
            href={`/werken-bij/${vacancy.slug}`}
            newLabel={vacancy.isNew ? page.newLabel : null}
            tags={[employmentLabel(vacancy.employmentType), vacancy.location].filter((t): t is string => Boolean(t))}
          />
        ))}
        {/* Always last: open application by e-mail */}
        {page.openRowTitle && openMail ? (
          <VacancyRow title={page.openRowTitle} href={openMail} external tags={page.openRowTags ?? []} />
        ) : null}
      </ul>
    </section>
  )
}

// ── Open application panel ──────────────────────────────────────────────

export function OpenApplication({ page }: { page: CareersPage }) {
  if (!page.openHeading) return null

  const openMail = applicationMail(page, page.openRowTitle ?? undefined)
  const [firstLine, ...rest] = page.openHeading.split('\n')

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28">
      <div className="grid gap-10 rounded-xl bg-surface p-8 sm:p-12 lg:grid-cols-2 lg:gap-0">
        <div className="lg:border-r lg:border-foreground/15 lg:pr-12">
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-foreground">
            {firstLine}
            {rest.map((line, index) => (
              <span key={index}>
                <br />
                {line}
              </span>
            ))}
          </h2>
          {page.openText ? (
            <p className="mt-5 max-w-md leading-relaxed text-foreground/75">
              <TextWithPhoneLinks text={page.openText} />
            </p>
          ) : null}
          {page.openButtonLabel && openMail ? (
            <a
              href={openMail}
              className="mt-8 inline-flex items-center gap-3 rounded bg-foreground px-6 py-3.5 font-semibold text-background transition hover:bg-foreground/85"
            >
              {page.openButtonLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : null}
        </div>

        {page.reasons?.length ? (
          <ul className="space-y-7 lg:pl-12">
            {page.reasons.map(({ _key, icon, title, text }) => (
              <li key={_key} className="flex gap-5">
                {iconByName(icon, 'h-9 w-9 shrink-0 text-foreground')}
                <div>
                  <p className="font-semibold text-foreground">{title}</p>
                  {text ? <p className="mt-1 text-sm leading-relaxed text-foreground/70">{text}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}

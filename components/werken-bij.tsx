import Image from 'next/image'
import Link from 'next/link'

import type { VacancyListItem } from '@/sanity/lib/types'
import { CodeIcon, PeopleIcon } from './icons'

// Building blocks of /werken-bij: hero with vacancy count, the vacancy list
// and the "open sollicitatie" panel.

const CONTACT_MAIL = 'mailto:info@metafactory.nl?subject=Open%20sollicitatie'

const employmentLabels: Record<NonNullable<VacancyListItem['employmentType']>, string> = {
  'Full-time': 'Fulltime',
  'Part-time': 'Parttime',
  'Freelance / Contract': 'Freelance',
  Internship: 'Stage',
}

function ArrowUpRight({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function SproutIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20v-9" />
      <path d="M12 11C12 7 9 5 5 5c0 4 3 6 7 6Z" />
      <path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6Z" />
      <path d="M6 20h12" />
    </svg>
  )
}

// ── Hero ────────────────────────────────────────────────────────────────

export function WerkenBijHero({ vacancyCount }: { vacancyCount: number }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#eef0f1]">
      {/* Desktop: photo on the right, fading into the background on the left */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[72%] lg:block">
        <Image
          src="/images/werken-bij-hero.png"
          alt=""
          fill
          sizes="72vw"
          fetchPriority="high"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#eef0f1] from-10% via-[#eef0f1]/50 via-40% to-transparent to-70%" />
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-4 pb-14 pt-14 sm:px-6 lg:px-8 lg:py-24 2xl:max-w-[min(94vw,2200px)]">
        <div className="max-w-xl">
          <p className="flex items-center gap-5 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/70">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent/70" />
            Werken bij MetaFactory
          </p>
          <h1 className="mt-8 text-5xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-6xl">
            Bouw mee aan de toekomst van <span className="text-accent">software</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-foreground/75">
            Werk met ervaren engineers aan complexe softwareoplossingen en ontdek hoe AI het
            softwareontwikkelproces verandert.
          </p>
          <a href="#vacatures" className="mt-12 inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/80 hover:text-accent">
            Openstaande vacatures
            <span className="grid h-8 min-w-8 place-items-center rounded bg-accent/15 px-2 text-sm tracking-normal text-foreground">
              {vacancyCount}
            </span>
          </a>
        </div>
      </div>

      {/* Phones and tablets: photo below the text */}
      <div className="relative aspect-[16/9] w-full lg:hidden">
        <Image src="/images/werken-bij-hero.png" alt="Collega's van MetaFactory in gesprek" fill sizes="100vw" className="object-cover object-[60%_40%]" />
      </div>
    </section>
  )
}

// ── Vacancy list ────────────────────────────────────────────────────────

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-foreground/[0.06] px-2.5 py-1 text-sm text-foreground/80">{children}</span>
}

function VacancyRow({ title, href, isNew, tags, external }: {
  title: string
  href: string
  isNew?: boolean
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
          {isNew ? (
            <span className="rounded bg-accent/15 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">Nieuw</span>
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

export function VacancyList({ vacancies }: { vacancies: VacancyListItem[] }) {
  return (
    <section id="vacatures" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pt-10 sm:px-6 lg:px-8">
      <h2 className="sr-only">Openstaande vacatures</h2>
      <ul>
        {vacancies.map((vacancy) => (
          <VacancyRow
            key={vacancy._id}
            title={vacancy.title}
            href={`/werken-bij/${vacancy.slug}`}
            isNew={vacancy.isNew}
            tags={[
              vacancy.employmentType ? employmentLabels[vacancy.employmentType] : null,
              vacancy.location,
            ].filter((t): t is string => Boolean(t))}
          />
        ))}
        {/* Always last: open application by e-mail */}
        <VacancyRow title="Open sollicitatie" href={CONTACT_MAIL} external tags={['Fulltime', 'Amsterdam']} />
      </ul>
    </section>
  )
}

// ── Open application panel ──────────────────────────────────────────────

const reasons = [
  {
    Icon: PeopleIcon,
    title: 'Slimme collega’s',
    text: 'Je werkt in een hecht team van ervaren developers, architecten en consultants die elkaar beter maken.',
  },
  {
    Icon: CodeIcon,
    title: 'Moderne stack en AI',
    text: 'Java, Spring Boot en onze AI delivery pipeline OpenJCockpit, voor klanten die het verschil willen maken.',
  },
  {
    Icon: SproutIcon,
    title: 'Ruimte om te groeien',
    text: 'Tijd voor nieuwe technologie en opleidingen. Je hoeft geen manager te worden om te groeien.',
  },
]

export function OpenApplication() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28">
      <div className="grid gap-10 rounded-xl bg-[#eef0f1] p-8 sm:p-12 lg:grid-cols-2 lg:gap-0">
        <div className="lg:border-r lg:border-foreground/15 lg:pr-12">
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-foreground">
            Geen passende vacature,
            <br />
            maar wel interesse?
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-foreground/75">
            Ook als er geen openstaande vacature is, maken we graag kennis met je. Bel Tony Koeleman op{' '}
            <a href="tel:+31653314001" className="underline decoration-accent underline-offset-4">06-53314001</a> of
            mail ons.
          </p>
          <a
            href={CONTACT_MAIL}
            className="mt-8 inline-flex items-center gap-3 rounded bg-foreground px-6 py-3.5 font-semibold text-white transition hover:bg-foreground/85"
          >
            Stuur een open sollicitatie
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <ul className="space-y-7 lg:pl-12">
          {reasons.map(({ Icon, title, text }) => (
            <li key={title} className="flex gap-5">
              <Icon className="h-9 w-9 shrink-0 text-foreground" />
              <div>
                <p className="font-semibold text-foreground">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/70">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

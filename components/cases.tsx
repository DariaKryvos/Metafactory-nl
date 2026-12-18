import Image from 'next/image'
import Link from 'next/link'

import type { CaseCard as CaseCardData, CaseDetail } from '@/sanity/lib/types'
import { Eyebrow } from './eyebrow'

// Building blocks of /cases and /cases/[slug]. The cases come from Sanity
// (Case Studies); labels such as "Vraagstuk" from the "Cases page" document.

function Container({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)] ${className}`}>
      {children}
    </div>
  )
}

// "Paragraph one\n\nParagraph two" → separate <p>s
function Paragraphs({ text, className }: { text: string | null; className?: string }) {
  if (!text) return null
  return (
    <>
      {text.split(/\n\s*\n/).map((paragraph) => (
        <p key={paragraph.slice(0, 32)} className={className}>
          {paragraph}
        </p>
      ))}
    </>
  )
}

export function Tags({ tags, light }: { tags: string[] | null; light?: boolean }) {
  if (!tags?.length) return null
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className={`rounded px-2.5 py-1 text-xs font-medium ${light ? 'bg-white/80 text-foreground/80 dark:bg-white/10' : 'bg-foreground/[0.06] text-foreground/75'}`}
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}

// ── Case card (overview + "Meer cases") ─────────────────────────────────

export function CaseCard({ item, priority, linkLabel }: { item: CaseCardData; priority?: boolean; linkLabel?: string | null }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-foreground/10 bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-foreground/5">
        {item.coverImage?.url ? (
          <Image
            src={item.coverImage.url}
            alt={item.coverImage.alt ?? ''}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            fetchPriority={priority ? 'high' : undefined}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{item.client}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug text-foreground">
          <Link href={`/cases/${item.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
            {item.title}
          </Link>
        </h3>
        {item.shortDescription ? <p className="mt-3 text-sm leading-relaxed text-foreground/70">{item.shortDescription}</p> : null}
        <div className="mt-5">
          <Tags tags={item.tags} />
        </div>
        {linkLabel ? (
          <p className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-foreground group-hover:text-accent">
            {linkLabel} <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
          </p>
        ) : null}
      </div>
    </article>
  )
}

export function CaseGridSection({
  cases,
  heading,
  linkLabel,
}: {
  cases: CaseCardData[]
  heading?: string | null
  linkLabel?: string | null
}) {
  if (cases.length === 0) return null
  return (
    <Container className="py-14 lg:py-20">
      {heading ? <h2 className="mb-10 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{heading}</h2> : null}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((item, index) => (
          <li key={item._id}>
            <CaseCard item={item} priority={index === 0} linkLabel={linkLabel} />
          </li>
        ))}
      </ul>
    </Container>
  )
}

// ── Case detail: challenge + quote ──────────────────────────────────────

export function CaseChallenge({ item, label }: { item: CaseDetail; label?: string | null }) {
  if (!item.challengeTitle && !item.challengeText) return null
  const quote = item.quote

  return (
    <Container className="grid gap-12 py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-20">
      <div>
        {label ? <Eyebrow>{label}</Eyebrow> : null}
        {item.challengeTitle ? (
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">{item.challengeTitle}</h2>
        ) : null}
        <div className="mt-6 space-y-4">
          <Paragraphs text={item.challengeText} className="text-lg leading-relaxed text-foreground/75" />
        </div>
      </div>

      {quote?.text ? (
        <figure className="self-start rounded-xl bg-[#0b2a31] p-8 text-white shadow-sm">
          <svg aria-hidden="true" viewBox="0 0 32 24" className="h-7 w-9 text-accent" fill="currentColor">
            <path d="M0 24V13.7C0 5.6 4.4 1 13.3 0l1.2 3.4C9.6 4.6 7.4 7.3 7.2 11.2H13V24zm18 0V13.7C18 5.6 22.4 1 31.3 0l1.2 3.4c-4.9 1.2-7.1 3.9-7.3 7.8H31V24z" />
          </svg>
          <blockquote className="mt-5 text-xl font-medium leading-relaxed">{quote.text}</blockquote>
          <figcaption className="mt-7 flex items-center gap-4">
            {quote.photo?.url ? (
              <Image
                src={quote.photo.url}
                alt={quote.photo.alt ?? quote.name ?? ''}
                width={64}
                height={64}
                className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-accent/60"
              />
            ) : null}
            <span>
              <span className="block font-semibold">{quote.name}</span>
              <span className="block text-sm text-white/70">{quote.role}</span>
            </span>
          </figcaption>
        </figure>
      ) : null}
    </Container>
  )
}

// ── Case detail: result + highlights ────────────────────────────────────

export function CaseResult({ item, label }: { item: CaseDetail; label?: string | null }) {
  const image = item.images?.[0]
  if (!item.resultTitle && !item.resultText && !item.highlights?.length) return null

  return (
    <section className="bg-surface-teal">
      <Container className="py-14 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {image?.url ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-foreground/5 shadow-sm">
              <Image src={image.url} alt={image.alt ?? ''} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          ) : null}
          <div>
            {label ? <Eyebrow>{label}</Eyebrow> : null}
            {item.resultTitle ? (
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">{item.resultTitle}</h2>
            ) : null}
            <div className="mt-6 space-y-4">
              <Paragraphs text={item.resultText} className="text-lg leading-relaxed text-foreground/75" />
            </div>
          </div>
        </div>

        {item.highlights?.length ? (
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {item.highlights.map((highlight) => (
              <li key={highlight._key} className="rounded-xl bg-card p-7 shadow-sm">
                <span aria-hidden="true" className="block h-0.5 w-8 rounded-full bg-accent" />
                <h3 className="mt-4 text-xl font-bold text-foreground">{highlight.title}</h3>
                {highlight.text ? <p className="mt-2 leading-relaxed text-foreground/70">{highlight.text}</p> : null}
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  )
}

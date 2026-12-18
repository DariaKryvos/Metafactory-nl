import Image from 'next/image'

import { focusPosition, urlFor } from '@/sanity/lib/image'
import type { AboutPage, TeamMember } from '@/sanity/lib/types'
import { Eyebrow } from './eyebrow'
import { iconByName } from './icons'
import { PageHero } from './page-hero'
import { SplitCta } from './split-cta'

// Building blocks of /over-ons: hero, pillars, team grid and the "nieuwe
// collega" banner. All texts and photos come from Sanity ("Over ons page"
// document, team members from "Team"); a block without content is left out.

// Wrapper with the site's standard content width
function Container({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)] ${className}`}>
      {children}
    </div>
  )
}

// ── Hero ────────────────────────────────────────────────────────────────

export function OverOnsHero({ page }: { page: AboutPage }) {
  if (!page.heroHeading) return null

  return (
    <PageHero
      eyebrow={page.heroEyebrow ?? ''}
      heading={page.heroHeading}
      highlight={page.heroHighlight ?? undefined}
      text={page.heroText ?? ''}
      image={page.heroImage?.url ? { src: page.heroImage.url, alt: page.heroImage.alt ?? '' } : undefined}
      tall
    />
  )
}

// ── Pillars ─────────────────────────────────────────────────────────────

export function Pillars({ page }: { page: AboutPage }) {
  if (!page.pillars?.length) return null

  return (
    <Container className="py-10">
      <ul className="grid gap-8 md:grid-cols-3 md:gap-0">
        {page.pillars.map(({ _key, icon, title, text }) => (
          <li key={_key} className="flex gap-5 md:border-l md:border-foreground/10 md:px-8 md:first:border-l-0 md:first:pl-0">
            {iconByName(icon, 'h-11 w-11 shrink-0 text-accent')}
            <div>
              <p className="text-lg font-semibold text-foreground">{title}</p>
              {text ? <p className="mt-1 text-sm leading-relaxed text-foreground/70">{text}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </Container>
  )
}

// ── Team grid ───────────────────────────────────────────────────────────

// 4:5 portrait from Sanity's image CDN. Applies the crop and hotspot set in
// the Studio; without a hotspot it centres slightly above the middle (faces).
function portraitUrl(photo: NonNullable<TeamMember['photo']>) {
  const image = urlFor(photo).width(640).height(800).fit('crop').auto('format')
  return (photo.hotspot ? image : image.crop('focalpoint').focalPoint(0.5, 0.35)).url()
}

// "Daria Kryvosheieva" → "DK"; lowercase name parts ("van", "de") are skipped
function initials(name: string) {
  const parts = name.split(/\s+/).filter((p) => p[0] && p[0] === p[0].toUpperCase())
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase()
}

// Portrait card (not clickable). The photos come from different shoots, so
// they get one look: half desaturated with a light teal tint, and the name
// in white on a dark fade at the bottom.
function TeamCard({ member }: { member: TeamMember }) {
  return (
    <li className="relative isolate aspect-[4/5] overflow-hidden rounded-xl bg-[#0e1726] shadow-sm ring-1 ring-foreground/10">
      {member.photo?.url ? (
        <Image
          src={portraitUrl(member.photo)}
          alt={member.photo.alt ?? member.name}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="-z-20 object-cover grayscale-[50%] contrast-[1.05]"
        />
      ) : (
        // No photo yet: initials on a dark teal panel
        <div aria-hidden="true" className="absolute inset-0 -z-20 grid place-items-center bg-gradient-to-br from-[#16394a] to-[#0e1726] pb-16">
          <span className="text-5xl font-semibold tracking-wide text-accent/80">{initials(member.name)}</span>
        </div>
      )}
      {/* Teal tint + dark fade so the white text stays readable */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-accent/10 mix-blend-multiply" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0e1726]/90 via-[#0e1726]/25 via-45% to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-4">
        <span aria-hidden="true" className="mb-2.5 block h-0.5 w-6 rounded-full bg-accent" />
        <p className="font-semibold leading-snug text-white">{member.name}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-white/75">{member.role}</p>
      </div>
    </li>
  )
}

export function TeamGrid({ page, team }: { page: AboutPage; team: TeamMember[] }) {
  if (team.length === 0) return null

  return (
    <Container className="py-12 lg:py-16">
      {page.teamEyebrow || page.teamHeading ? (
        <div className="mb-10">
          {page.teamEyebrow ? <Eyebrow>{page.teamEyebrow}</Eyebrow> : null}
          {page.teamHeading ? (
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{page.teamHeading}</h2>
          ) : null}
        </div>
      ) : null}

      {/* Flex instead of grid so an incomplete last row is centred */}
      <ul className="flex flex-wrap justify-center gap-4 lg:gap-5 [&>li]:w-[calc((100%-1rem)/2)] sm:[&>li]:w-[calc((100%-2rem)/3)] lg:[&>li]:w-[calc((100%-5rem)/5)]">
        {team.map((member) => (
          <TeamCard key={member._id} member={member} />
        ))}
      </ul>
    </Container>
  )
}

// ── Join footer ─────────────────────────────────────────────────────────

// Closing section, also used at the bottom of /cases. The photo's focus
// point is the hotspot set in the Studio.
export function JoinBanner({ page }: { page: AboutPage }) {
  const image = page.ctaImage
  if (!page.ctaHeading || !image?.url) return null

  const position = focusPosition(image)

  return (
    <SplitCta
      eyebrow={page.ctaEyebrow ?? ''}
      heading={page.ctaHeading}
      text={page.ctaText ?? ''}
      button={page.ctaButton?.label && page.ctaButton.url ? { label: page.ctaButton.label, href: page.ctaButton.url } : undefined}
      image={{ src: image.url, alt: image.alt ?? '', position, mobilePosition: position }}
      photoStyle="natural"
    />
  )
}

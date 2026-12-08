import Image from 'next/image'
import Link from 'next/link'

import { urlFor } from '@/sanity/lib/image'
import type { TeamMember } from '@/sanity/lib/types'
import { CodeIcon, LayersIcon, PeopleIcon } from './icons'
import { PageHero } from './page-hero'

// Building blocks of /over-ons: hero, three pillars, team grid and the
// "nieuwe collega" banner.

function ArrowUpRight({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-foreground">
      <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
      {children}
    </p>
  )
}

// Wrapper with the site's standard content width
function Container({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)] ${className}`}>
      {children}
    </div>
  )
}

// ── Hero ────────────────────────────────────────────────────────────────

export function OverOnsHero() {
  return (
    <PageHero
      eyebrow="Over ons"
      heading="Het MetaFactory"
      highlight="team."
      text="Een bijzondere mix van professionals, thuis in softwareontwikkeling, operational excellence, gebruikersgerichte aanpak en co-creatie."
      image={{ src: '/images/over-ons-hero.png', alt: 'Het MetaFactory team in overleg op kantoor' }}
    />
  )
}

// ── Pillars ─────────────────────────────────────────────────────────────

const pillars = [
  {
    Icon: CodeIcon,
    title: 'Java & software engineering',
    text: 'Een Java boutique met focus op kwaliteit en vakmanschap.',
  },
  {
    Icon: LayersIcon,
    title: 'AI in de praktijk',
    text: 'Onze AI delivery pipeline OpenJCockpit, ingezet in klantprojecten.',
  },
  {
    Icon: PeopleIcon,
    title: 'Ervaren specialisten',
    text: 'Slimme collega’s die elkaar beter maken, met autonomie en vertrouwen.',
  },
]

export function Pillars() {
  return (
    <Container className="py-10">
      <ul className="grid gap-8 md:grid-cols-3 md:gap-0">
        {pillars.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-5 md:border-l md:border-foreground/10 md:px-8 md:first:border-l-0 md:first:pl-0">
            <Icon className="h-11 w-11 shrink-0 text-accent" />
            <div>
              <p className="text-lg font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/70">{text}</p>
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

export function TeamGrid({ team }: { team: TeamMember[] }) {
  if (team.length === 0) return null

  return (
    <Container className="py-12 lg:py-16">
      <div className="mb-10">
        <Eyebrow>Ons team</Eyebrow>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">De mensen achter MetaFactory.</h2>
      </div>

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

// Full-width closing section, same layout as the closing section on /blogs:
// light teal panel with the text on the left, tinted photo on the right
// behind a slanted edge.
export function JoinBanner() {
  return (
    <section className="relative isolate mt-8 overflow-hidden bg-[#e9f5f5]">
      {/* Desktop: blue-tinted photo on the right half, slanted left edge */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] lg:block [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
        <Image src="/images/over-ons-team.jpg" alt="" fill sizes="58vw" className="object-cover object-[70%_45%]" />
        {/* Same blue overlay as the /blogs footer photo (blog-cta.tsx) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a31] via-[#0b2a31]/90 to-[#0b2a31]/60" />
      </div>

      <Container className="grid lg:grid-cols-2">
        <div className="py-14 lg:py-20 lg:pr-16">
          <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-foreground">
            <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
            Werken bij
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            Word jij onze nieuwe collega?
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-foreground/75">
            Wat je uitdaging ook is: samen bouwen we snel betrouwbare oplossingen die precies passen bij het doel.
          </p>
          <Link
            href="/werken-bij"
            className="mt-8 inline-flex items-center gap-3 rounded-sm bg-secondary px-6 py-3 font-semibold text-white transition hover:brightness-110"
          >
            Kom ook bij het team <ArrowUpRight />
          </Link>
        </div>
      </Container>

      {/* Phones and tablets: blue-tinted photo below the text */}
      <div className="relative aspect-[16/9] w-full lg:hidden">
        <Image src="/images/over-ons-team.jpg" alt="Collega's van MetaFactory aan het werk op kantoor" fill sizes="100vw" className="object-cover object-[65%_45%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#0b2a31] via-[#0b2a31]/90 to-[#0b2a31]/60" />
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'

import type { HeroButton, Homepage } from '@/sanity/lib/types'
import { Eyebrow as SharedEyebrow } from './eyebrow'

type HomeHeroProps = Pick<
  Homepage,
  'heroLayout' | 'heroEyebrow' | 'heroHeading' | 'heroSubheading' | 'heroImage' | 'heroButtons'
>

type ButtonStyle = NonNullable<HeroButton['style']>

// Which part of the heading is teal:
// - words between *asterisks*: "voor *complexe uitdagingen.*"
// - otherwise the last word: "… met impact."
function splitHighlight(text: string) {
  const marked = text.match(/^(.*?)\*(.+?)\*(.*)$/)
  if (marked) return { start: marked[1], highlight: marked[2], end: marked[3] }

  const index = text.trimEnd().lastIndexOf(' ')
  if (index === -1) return { start: '', highlight: text, end: '' }
  return { start: text.slice(0, index + 1), highlight: text.slice(index + 1), end: '' }
}

const buttonStyles: Record<ButtonStyle, string> = {
  // Solid orange, almost square corners
  Primary: 'rounded-sm bg-secondary px-6 py-3.5 text-white hover:brightness-110',
  // Plain text link with an arrow
  Secondary: 'py-3.5 text-foreground hover:text-accent',
  Ghost: 'text-foreground underline decoration-accent decoration-2 underline-offset-4',
  // Solid navy
  Dark: 'rounded-md bg-foreground px-7 py-4 text-background hover:bg-foreground/85',
  // Round play icon + label
  Play: 'text-foreground hover:text-accent',
}

const buttonArrow: Record<ButtonStyle, string | null> = {
  Primary: '↗',
  Secondary: '→',
  Ghost: '↗',
  Dark: '↗',
  Play: null,
}

function PlayIcon() {
  return (
    <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full border-2 border-current">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor">
        <path d="M7 4.5v15l12-7.5z" />
      </svg>
    </span>
  )
}

function HeroButtons({ buttons }: { buttons: HeroButton[] | null }) {
  if (!buttons?.length) return null

  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4">
      {buttons.map((button) => {
        const style = button.style ?? 'Primary'
        const arrow = buttonArrow[style]
        return (
          <Link
            key={button._key}
            href={button.url}
            className={`inline-flex items-center gap-4 text-lg font-semibold transition ${buttonStyles[style]}`}
          >
            {style === 'Play' ? <PlayIcon /> : null}
            {button.label}
            {arrow ? <span aria-hidden="true">{arrow}</span> : null}
          </Link>
        )
      })}
    </div>
  )
}

function Eyebrow({ text }: { text: string | null }) {
  if (!text) return null
  return (
    <SharedEyebrow className="mb-6">{text}</SharedEyebrow>
  )
}

export function HomeHero({ heroLayout, heroEyebrow, heroHeading, heroSubheading, heroImage, heroButtons }: HomeHeroProps) {
  if (!heroHeading) return null

  const { start, highlight, end } = splitHighlight(heroHeading)

  // ── Layout "background": illustration behind the whole banner ──────────
  if (heroLayout === 'background') {
    return (
      <section className="relative isolate overflow-hidden bg-[#f7f9fb] dark:bg-background">
        {/* Desktop: the illustration fills the banner; its left side is
            plain background colour, so the text sits on top of it. */}
        {heroImage?.url ? (
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden lg:block">
            <Image
              src={heroImage.url}
              alt=""
              fill
              sizes="100vw"
              fetchPriority="high"
              className="object-cover object-right dark:opacity-40"
            />
            {/* Dark mode: the light illustration is faded and the left side
                turns dark, so the text stays readable */}
            <div className="absolute inset-0 hidden bg-gradient-to-r from-background from-30% via-background/60 via-55% to-transparent dark:block" />
          </div>
        ) : null}

        <div className="mx-auto w-full max-w-[1360px] px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pb-40 lg:pt-28 2xl:max-w-[min(94vw,2200px)]">
          <div className="max-w-2xl">
            <Eyebrow text={heroEyebrow} />
            <h1 className="text-balance text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {start}
              <span className="font-semibold text-accent">{highlight}</span>
              {end}
            </h1>
            {heroSubheading ? (
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-foreground/70 sm:text-xl">{heroSubheading}</p>
            ) : null}
            <HeroButtons buttons={heroButtons} />
          </div>
        </div>

        {/* Phones and tablets: illustration below the text */}
        {heroImage?.url ? (
          <div className="relative aspect-[4/3] w-full lg:hidden">
            <Image
              src={heroImage.url}
              alt={heroImage.alt ?? ''}
              fill
              sizes="100vw"
              className="object-cover object-[78%_50%] dark:opacity-60"
            />
          </div>
        ) : null}
      </section>
    )
  }

  // ── Layout "slanted" (default): photo on the right with a slanted edge ──
  return (
    <section className="relative isolate overflow-hidden bg-background">
      {/* Desktop: photo on the right half with a slanted left edge and a
          thin teal stripe along that edge. */}
      {heroImage?.url ? (
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] lg:block">
          <div className="absolute inset-0 bg-accent [clip-path:polygon(24%_0,31%_0,7%_100%,0_100%)]" />
          <div className="absolute inset-0 [clip-path:polygon(31%_0,100%_0,100%_100%,7%_100%)]">
            <Image
              src={heroImage.url}
              alt=""
              fill
              sizes="58vw"
              fetchPriority="high"
              className="object-cover object-[70%_30%]"
            />
          </div>
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1360px] px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:py-28 2xl:max-w-[min(94vw,2200px)]">
        <div className="max-w-xl">
          <Eyebrow text={heroEyebrow} />
          <h1 className="text-5xl font-bold leading-[1.04] tracking-tight text-foreground sm:text-6xl 2xl:text-7xl">
            {start}
            <span className="text-accent">{highlight}</span>
            {end}
          </h1>
          {heroSubheading ? (
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/75">{heroSubheading}</p>
          ) : null}
          <HeroButtons buttons={heroButtons} />
        </div>
      </div>

      {/* Phones and tablets: the photo below the text, full width */}
      {heroImage?.url ? (
        <div className="relative aspect-[4/3] w-full lg:hidden">
          <Image
            src={heroImage.url}
            alt={heroImage.alt ?? ''}
            fill
            sizes="100vw"
            className="object-cover object-[70%_30%]"
          />
        </div>
      ) : null}
    </section>
  )
}

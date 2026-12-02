import Image from 'next/image'
import Link from 'next/link'

import type { HeroButton, Homepage } from '@/sanity/lib/types'

type HomeHeroProps = Pick<Homepage, 'heroHeading' | 'heroSubheading' | 'heroImage' | 'heroButtons'>

// The last word of the heading gets the teal→orange gradient
// ("… en innovatie.") so editors don't need any special markup.
function splitLastWord(text: string) {
  const index = text.trimEnd().lastIndexOf(' ')
  if (index === -1) return { start: '', last: text }
  return { start: text.slice(0, index + 1), last: text.slice(index + 1) }
}

// Brand colours (primary = teal, secondary = orange) come from app/globals.css.
// Primary: orange gradient with white text. The gradient ends in a darker
// orange and the text is large + semibold so the white stays readable.
const buttonStyles: Record<NonNullable<HeroButton['style']>, string> = {
  Primary:
    'bg-gradient-to-br from-secondary to-[#dc5f2a] text-white shadow-md shadow-secondary/30 hover:brightness-105',
  Secondary: 'border border-white/40 text-foreground hover:border-white',
  Ghost: 'text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:decoration-secondary',
}

// Outlined "play" triangle shown before the label of Secondary buttons.
function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M7 4.5v15l12-7.5z" />
    </svg>
  )
}

export function HomeHero({ heroHeading, heroSubheading, heroImage, heroButtons }: HomeHeroProps) {
  if (!heroHeading) return null

  const { start, last } = splitLastWord(heroHeading)

  return (
    <section className="overflow-hidden bg-background">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center 2xl:max-w-[min(94vw,2200px)] gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:px-8 lg:py-12">
        {/* Left: text. z-10 keeps it above the image, which overlaps this column. */}
        <div className="relative z-10">
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.6rem] 2xl:text-[4.25rem]">
            {start}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {last}
            </span>
          </h1>

          {heroSubheading ? (
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300 sm:text-xl">
              {heroSubheading}
            </p>
          ) : null}

          {heroButtons?.length ? (
            <div className="mt-10 flex flex-wrap gap-4">
              {heroButtons.map((button) => {
                const style = button.style ?? 'Primary'
                return (
                  <Link
                    key={button._key}
                    href={button.url}
                    className={`inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-semibold transition ${buttonStyles[style]}`}
                  >
                    {/* Secondary: play icon before the label; others: arrow after it */}
                    {style === 'Secondary' ? <PlayIcon /> : null}
                    {button.label}
                    {style === 'Secondary' ? null : <span aria-hidden="true">↗</span>}
                  </Link>
                )
              })}
            </div>
          ) : null}
        </div>

        {/* Right: the uploaded image, shown whole at its own proportions.
            The slanted edge and purple curve are part of the image itself. */}
        {heroImage?.url ? (
          <Image
            src={heroImage.url}
            alt={heroImage.alt ?? ''}
            width={heroImage.width}
            height={heroImage.height}
            sizes="(min-width: 1024px) 65vw, 100vw"
            fetchPriority="high"
            className="h-auto w-full rounded-3xl"
          />
        ) : null}
      </div>
    </section>
  )
}

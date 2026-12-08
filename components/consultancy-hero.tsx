import Image from 'next/image'
import Link from 'next/link'

import type { ConsultancyPage } from '@/sanity/lib/types'
import { HeroVideo } from './hero-video'

// Consultancy hero in the same style as /werken-bij: light grey background,
// media on the right fading in from the left. The media is a slowed-down,
// lightened background video when `video` is set, otherwise the hero
// photo from the Studio. Text and buttons come from the Consultancy page.

type ConsultancyHeroProps = Pick<
  ConsultancyPage,
  'heroEyebrow' | 'heroHeading' | 'heroSubheading' | 'heroImage' | 'heroButtons'
> & { video?: { src: string; poster?: string } | null }

// "Software-expertise voor *complexe uitdagingen.*" → teal part between *…*
function splitHighlight(text: string) {
  const match = text.match(/^(.*?)\*(.+?)\*(.*)$/)
  return match ? { start: match[1], highlight: match[2], end: match[3] } : { start: text, highlight: '', end: '' }
}

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function Media({ video, image, sizes, priority }: {
  video?: ConsultancyHeroProps['video']
  image: ConsultancyPage['heroImage']
  sizes: string
  priority?: boolean
}) {
  if (video) {
    return (
      <HeroVideo
        src={video.src}
        poster={video.poster ?? image?.url}
        className="absolute inset-0 h-full w-full object-cover object-[60%_50%]"
      />
    )
  }
  if (!image?.url) return null
  return (
    <Image
      src={image.url}
      alt={image.alt ?? ''}
      fill
      sizes={sizes}
      fetchPriority={priority ? 'high' : undefined}
      className="object-cover"
    />
  )
}

export function ConsultancyHero({ heroEyebrow, heroHeading, heroSubheading, heroImage, heroButtons, video }: ConsultancyHeroProps) {
  if (!heroHeading) return null
  const { start, highlight, end } = splitHighlight(heroHeading)
  const [primary, ...secondary] = heroButtons ?? []

  return (
    <section className="relative isolate overflow-hidden bg-[#eef0f1]">
      {/* Desktop: media on the right, lightened and fading into the background */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[64%] lg:block">
        <Media video={video} image={heroImage} sizes="64vw" priority />
        {/* White wash: lighter towards the right so the right side stays clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent to-50%" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#eef0f1] from-5% via-[#eef0f1]/40 via-30% to-transparent to-55%" />
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-4 pb-14 pt-14 sm:px-6 lg:px-8 lg:py-28 2xl:max-w-[min(94vw,2200px)]">
        <div className="max-w-xl">
          {heroEyebrow ? (
            <p className="flex items-center gap-5 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/70">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent/70" />
              {heroEyebrow}
            </p>
          ) : null}
          <h1 className="mt-8 text-5xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-6xl">
            {start}
            {highlight ? <span className="text-accent">{highlight}</span> : null}
            {end}
          </h1>
          {heroSubheading ? (
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-foreground/75">{heroSubheading}</p>
          ) : null}

          {primary || secondary.length ? (
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              {primary ? (
                <Link
                  href={primary.url}
                  className="inline-flex items-center gap-3 rounded bg-foreground px-6 py-3.5 font-semibold text-white transition hover:bg-foreground/85"
                >
                  {primary.label} <ArrowUpRight />
                </Link>
              ) : null}
              {secondary.map((button) => (
                <Link key={button._key} href={button.url} className="inline-flex items-center gap-3 font-semibold text-foreground hover:text-accent">
                  {button.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Phones and tablets: media below the text */}
      <div className="relative aspect-[16/9] w-full lg:hidden">
        <Media video={video} image={heroImage} sizes="100vw" />
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'

import type { HeroButton, Homepage } from '@/sanity/lib/types'

type HomeHeroProps = Pick<Homepage, 'heroHeading' | 'heroSubheading' | 'heroImage' | 'heroButtons'>

// The last word of the heading gets the blue→purple gradient
// ("… en innovatie.") so editors don't need any special markup.
function splitLastWord(text: string) {
  const index = text.trimEnd().lastIndexOf(' ')
  if (index === -1) return { start: '', last: text }
  return { start: text.slice(0, index + 1), last: text.slice(index + 1) }
}

const buttonStyles: Record<NonNullable<HeroButton['style']>, string> = {
  Primary: 'bg-[#0b1736] text-white hover:bg-[#16244d]',
  Secondary: 'border border-[#0b1736] text-[#0b1736] hover:bg-[#0b1736] hover:text-white',
  Ghost: 'text-[#0b1736] underline-offset-4 hover:underline',
}

export function HomeHero({ heroHeading, heroSubheading, heroImage, heroButtons }: HomeHeroProps) {
  if (!heroHeading) return null

  const { start, last } = splitLastWord(heroHeading)

  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[5fr_7fr] lg:gap-0 lg:px-8 lg:py-12">
        {/* Left: text. z-10 keeps it above the image, which overlaps this column. */}
        <div className="relative z-10">
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-[#0b1736] sm:text-5xl lg:text-[3.6rem]">
            {start}
            <span className="bg-gradient-to-r from-sky-500 to-violet-600 bg-clip-text text-transparent">
              {last}
            </span>
          </h1>

          {heroSubheading ? (
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-700 sm:text-xl">
              {heroSubheading}
            </p>
          ) : null}

          {heroButtons?.length ? (
            <div className="mt-10 flex flex-wrap gap-4">
              {heroButtons.map((button) => (
                <Link
                  key={button._key}
                  href={button.url}
                  className={`inline-flex items-center gap-3 rounded-full px-8 py-4 font-semibold transition ${buttonStyles[button.style ?? 'Primary']}`}
                >
                  {button.label}
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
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
            className="h-auto w-full lg:-ml-24 lg:w-[calc(100%+6rem)] lg:max-w-none"
          />
        ) : null}
      </div>
    </section>
  )
}

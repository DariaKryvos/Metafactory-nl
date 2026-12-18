import Image from 'next/image'
import Link from 'next/link'

import { Eyebrow } from './eyebrow'

// Full-width closing section used on /over-ons and /openjcockpit (same look
// as the /blogs footer): light teal panel with the text on the left, photo
// on the right behind a slanted edge with a dark blue overlay.

type SplitCtaProps = {
  eyebrow: string
  heading: string
  text: string
  // Optional: left out when not filled in (e.g. in Sanity)
  button?: { label: string; href: string }
  image: {
    src: string
    alt: string
    // CSS object-position on desktop / on phones
    position?: string
    mobilePosition?: string
  }
  // 'blue': photo fully tinted dark blue (default).
  // 'natural': photo keeps its colours, with only a dark teal shadow along
  // the steeper slanted edge (Over ons, Cases).
  photoStyle?: 'blue' | 'natural'
}

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function SplitCta({ eyebrow, heading, text, button, image, photoStyle = 'blue' }: SplitCtaProps) {
  const natural = photoStyle === 'natural'

  return (
    <section className={`relative isolate mt-8 overflow-hidden ${natural ? 'bg-surface-teal' : 'bg-surface-teal'}`}>
      {/* Desktop: photo on the right, slanted left edge */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 right-0 -z-10 hidden lg:block ${
          natural ? 'w-[65%] [clip-path:polygon(29%_0,100%_0,100%_100%,0_100%)]' : 'w-[58%] [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]'
        }`}
      >
        <Image
          src={image.src}
          alt=""
          fill
          sizes={natural ? '65vw' : '58vw'}
          className="object-cover"
          style={{ objectPosition: image.position }}
        />
        {natural ? (
          // Dark teal shadow along the slanted edge, fading into the photo
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a31] from-5% via-[#0b2a31]/35 via-25% to-transparent to-50%" />
        ) : (
          // Lighter blue overlay: dark at the slanted edge, photo shows through on the right
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a31]/85 via-[#0b2a31]/50 to-[#0b2a31]/20" />
        )}
      </div>

      <div className="mx-auto grid w-full max-w-[1360px] px-4 sm:px-6 lg:grid-cols-2 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        <div className={`py-14 lg:pr-16 ${natural ? 'lg:py-32' : 'lg:py-20'}`}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">{heading}</h2>
          <p
            className={`mt-4 leading-relaxed text-foreground/75 ${natural ? 'max-w-sm text-xl' : 'max-w-md text-lg'}`}
          >
            {text}
          </p>
          {button ? (
            <Link
              href={button.href}
              className="mt-8 inline-flex items-center gap-3 rounded-sm bg-secondary px-6 py-3 font-semibold text-white transition hover:brightness-110"
            >
              {button.label} <ArrowUpRight />
            </Link>
          ) : null}
        </div>
      </div>

      {/* Phones and tablets: blue-tinted photo below the text */}
      <div className="relative aspect-[16/9] w-full lg:hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: image.mobilePosition ?? image.position }}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-b ${
            natural ? 'from-[#0b2a31]/50 to-transparent to-40%' : 'from-[#0b2a31]/70 via-[#0b2a31]/40 to-[#0b2a31]/20'
          }`}
        />
      </div>
    </section>
  )
}

import Image from 'next/image'

import { Eyebrow } from './eyebrow'
import { HeroVideo } from './hero-video'

// Hero for inner pages (Over ons, Blogs, OpenJCockpit…): light grey
// background, photo or video on the right fading into it, orange corner
// accent. On phones the photo/video sits below the text.

type PageHeroProps = {
  eyebrow: string
  // Heading text before the teal part, and the teal part itself
  heading: string
  highlight?: string
  // Put the teal part on its own line instead of after a space
  highlightOnNewLine?: boolean
  // One paragraph, or several (each string becomes a paragraph)
  text: string | string[]
  // Optional bold line after the text (e.g. a tagline)
  tagline?: string
  // Photo; also the poster while a video loads. Optional: without photo or
  // video the banner is text only.
  image?: { src: string; alt: string }
  // CSS object-position for the desktop photo/video (default: right edge)
  imagePosition?: string
  // Optional background video instead of the photo (slowed down, lightened)
  video?: string
  // Taller banner on desktop (text stays vertically centred)
  tall?: boolean
  // Optional buttons below the text
  children?: React.ReactNode
}

export function PageHero({
  eyebrow,
  heading,
  highlight,
  highlightOnNewLine,
  text,
  tagline,
  image,
  imagePosition = 'right',
  video,
  tall,
  children,
}: PageHeroProps) {
  const paragraphs = Array.isArray(text) ? text : [text]

  return (
    <section
      className={`relative isolate overflow-hidden bg-surface ${tall ? 'lg:flex lg:min-h-[min(720px,80vh)] lg:items-center' : ''}`}
    >
      {/* Desktop: photo or video on the right, fading into the background */}
      {image || video ? (
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[66%] lg:block">
        {video ? (
          <>
            <HeroVideo
              src={video}
              poster={image?.src}
              className="absolute inset-0 h-full w-full object-cover dark:opacity-60"
              style={{ objectPosition: imagePosition }}
            />
            {/* Same light white wash as the Consultancy video, left side only */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent to-50% dark:hidden" />
          </>
        ) : image ? (
          <Image
            src={image.src}
            alt=""
            fill
            sizes="66vw"
            fetchPriority="high"
            className="object-cover dark:opacity-60"
            style={{ objectPosition: imagePosition }}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-surface from-5% via-surface/40 via-35% to-transparent to-65%" />
        {/* Orange corner accent */}
        <div className="absolute bottom-0 right-0 h-20 w-20 bg-secondary [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1360px] px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:py-24 2xl:max-w-[min(94vw,2200px)]">
        <div className="max-w-xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            {heading}
            {highlight ? (
              <>
                {highlightOnNewLine ? <br /> : ' '}
                <span className="text-accent">{highlight}</span>
              </>
            ) : null}
          </h1>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={`${index === 0 ? 'mt-6' : 'mt-4'} max-w-lg text-lg leading-relaxed text-foreground/80`}>
              {paragraph}
            </p>
          ))}
          {tagline ? <p className="mt-5 max-w-lg text-lg font-semibold text-foreground">{tagline}</p> : null}
          {children ? <div className="mt-9 flex flex-wrap items-center gap-4">{children}</div> : null}
        </div>
      </div>

      {/* Phones and tablets: photo or video below the text */}
      {image || video ? (
        <div className="relative aspect-[2/1] w-full lg:hidden">
          {video ? (
            <HeroVideo src={video} poster={image?.src} className="absolute inset-0 h-full w-full object-cover" />
          ) : image ? (
            <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'

// Full-width closing section used on /over-ons and /openjcockpit (same look
// as the /blogs footer): light teal panel with the text on the left, photo
// on the right behind a slanted edge with a dark blue overlay.

type SplitCtaProps = {
  eyebrow: string
  heading: string
  text: string
  button: { label: string; href: string }
  image: {
    src: string
    alt: string
    // CSS object-position on desktop / on phones
    position?: string
    mobilePosition?: string
  }
}

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function SplitCta({ eyebrow, heading, text, button, image }: SplitCtaProps) {
  return (
    <section className="relative isolate mt-8 overflow-hidden bg-[#e9f5f5]">
      {/* Desktop: blue-tinted photo on the right half, slanted left edge */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] lg:block [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
        <Image src={image.src} alt="" fill sizes="58vw" className="object-cover" style={{ objectPosition: image.position }} />
        {/* Same blue overlay as the /blogs footer photo (blog-cta.tsx) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a31] via-[#0b2a31]/90 to-[#0b2a31]/60" />
      </div>

      <div className="mx-auto grid w-full max-w-[1360px] px-4 sm:px-6 lg:grid-cols-2 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        <div className="py-14 lg:py-20 lg:pr-16">
          <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-foreground">
            <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
            {eyebrow}
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">{heading}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-foreground/75">{text}</p>
          <Link
            href={button.href}
            className="mt-8 inline-flex items-center gap-3 rounded-sm bg-secondary px-6 py-3 font-semibold text-white transition hover:brightness-110"
          >
            {button.label} <ArrowUpRight />
          </Link>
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
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#0b2a31] via-[#0b2a31]/90 to-[#0b2a31]/60" />
      </div>
    </section>
  )
}

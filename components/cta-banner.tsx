import Image from 'next/image'
import Link from 'next/link'

import type { LinkValue } from '@/sanity/lib/types'

type CtaBannerProps = {
  heading: string | null
  text: string | null
  button: LinkValue
  imageUrl: string | null
}

// Dark closing banner: teal slanted stripe on the left, big heading,
// divider, then text + orange button. Optional image fades in on the right.
export function CtaBanner({ heading, text, button, imageUrl }: CtaBannerProps) {
  if (!heading) return null

  return (
    <section className="relative isolate overflow-hidden bg-[#041a1c] text-white">
      {imageUrl ? (
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-[45%] opacity-45">
          <Image src={imageUrl} alt="" fill sizes="45vw" className="object-cover object-[right_bottom]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041a1c] via-[#041a1c]/70 to-transparent" />
        </div>
      ) : null}
      {/* Teal stripe along the left edge */}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 w-28 bg-accent [clip-path:polygon(55%_0,100%_0,45%_100%,0_100%)] sm:w-36" />

      <div className="mx-auto grid w-full max-w-[1360px] items-center gap-8 px-4 py-16 pl-24 sm:px-6 sm:pl-36 lg:grid-cols-2 lg:gap-0 lg:px-8 lg:pl-40 2xl:max-w-[min(94vw,2200px)]">
        <h2 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:pr-12">{heading}</h2>

        <div className="lg:border-l lg:border-white/25 lg:pl-12">
          {text ? <p className="max-w-md leading-relaxed text-white/90">{text}</p> : null}
          {button?.label && button.url ? (
            <Link
              href={button.url}
              className="mt-6 inline-flex items-center gap-3 rounded-sm bg-secondary px-6 py-3.5 font-semibold text-white transition hover:brightness-110"
            >
              {button.label}
              <span aria-hidden="true">↗</span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}

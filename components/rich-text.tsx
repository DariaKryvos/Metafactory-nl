import Image from 'next/image'
import Link from 'next/link'
import { PortableText, type PortableTextComponents } from 'next-sanity'

import type { RichTextValue } from '@/sanity/lib/types'

// Renders Portable Text from Sanity (the "Body" field of posts, vacancies…)
// as styled HTML: headings, paragraphs, lists, quotes, links and images.

type ImageValue = { url?: string; width?: number; height?: number; alt?: string; caption?: string }
type LinkValue = { href?: string; blank?: boolean }

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-5 leading-[1.75] text-foreground/80">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-12 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">{children}</h2>
    ),
    h3: ({ children }) => <h3 className="mt-10 text-xl font-bold leading-snug text-foreground">{children}</h3>,
    h4: ({ children }) => <h4 className="mt-8 text-lg font-semibold text-foreground">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="mt-8 border-l-4 border-accent pl-6 text-lg italic leading-relaxed text-foreground/80">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-accent">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6 marker:text-accent">{children}</ol>,
  },
  listItem: ({ children }) => <li className="pl-1 leading-[1.7] text-foreground/80">{children}</li>,
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
    link: ({ value, children }) => {
      const { href = '#', blank } = (value ?? {}) as LinkValue
      const className = 'font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent'
      // Internal links (/blogs/…) navigate within the site
      if (href.startsWith('/')) {
        return <Link href={href} className={className}>{children}</Link>
      }
      return (
        <a href={href} className={className} {...(blank || href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({ value }) => {
      const image = value as ImageValue
      if (!image.url) return null
      return (
        <figure className="mt-8">
          <Image
            src={image.url}
            alt={image.alt ?? ''}
            width={image.width ?? 1200}
            height={image.height ?? 800}
            sizes="(min-width: 768px) 720px, 100vw"
            className="h-auto w-full rounded-md"
          />
          {image.caption ? (
            <figcaption className="mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground/60">
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      )
    },
  },
}

export function RichText({ value }: { value: RichTextValue | null }) {
  if (!value?.length) return null
  return (
    <div className="[&>*:first-child]:mt-0">
      <PortableText value={value} components={components} />
    </div>
  )
}

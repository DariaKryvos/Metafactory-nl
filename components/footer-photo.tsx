'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'

import { focusPosition } from '@/sanity/lib/image'
import type { FooterPhotoValue } from '@/sanity/lib/types'

// Colleague photo in the site footer: a different photo per page. The photos
// and the pages they belong to are set in Global Settings → Footer → Photos
// per page; a photo without pages is the default for all other pages.
export function FooterPhoto({ photos }: { photos: FooterPhotoValue[] }) {
  const pathname = usePathname()
  const photo =
    photos.find((item) => item.paths?.some((path) => pathname.startsWith(path))) ??
    photos.find((item) => !item.paths?.length) ??
    photos[0]
  const image = photo?.image
  if (!image?.url) return null

  return (
    <Image
      src={image.url}
      alt={image.alt ?? ''}
      fill
      sizes="(min-width: 1280px) 30vw, 100vw"
      className="object-cover"
      style={{ objectPosition: focusPosition(image) }}
    />
  )
}

'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'

// Colleague photo in the site footer: a different photo per page, chosen
// so it doesn't repeat the photo that page already shows just above it.
const photos = {
  gesprek: { src: '/images/footer/collega-gesprek.jpg', alt: 'Twee collega’s van MetaFactory in gesprek aan een bureau', position: '55% 45%' },
  bureau: { src: '/images/footer/team-bureau.jpg', alt: 'Collega’s van MetaFactory aan het werk op kantoor', position: '35% 50%' },
  werkplek: { src: '/images/footer/team-werkplek.jpg', alt: 'Collega’s van MetaFactory op hun werkplek', position: '30% 50%' },
  scherm: { src: '/images/footer/team-scherm.jpg', alt: 'Collega’s van MetaFactory bespreken OpenJCockpit op een scherm', position: '45% 50%' },
} as const

const photoForPage: [prefix: string, photo: keyof typeof photos][] = [
  ['/consultancy', 'bureau'],
  ['/werken-bij', 'scherm'],
  ['/openjcockpit', 'werkplek'],
  ['/cases', 'scherm'],
  ['/blogs', 'bureau'],
  ['/over-ons', 'gesprek'],
  ['/contact', 'werkplek'],
]

export function FooterPhoto() {
  const pathname = usePathname()
  const match = photoForPage.find(([prefix]) => pathname.startsWith(prefix))
  const photo = photos[match?.[1] ?? 'gesprek']

  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes="(min-width: 1280px) 30vw, 100vw"
      className="object-cover"
      style={{ objectPosition: photo.position }}
    />
  )
}

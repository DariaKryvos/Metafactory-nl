import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

// CSS object-position from the hotspot (focus point) set in the Studio,
// e.g. { x: 0.7, y: 0.5 } → "70% 50%". Undefined without a hotspot.
export function focusPosition(image: { hotspot: { x: number; y: number } | null } | null | undefined) {
  return image?.hotspot ? `${Math.round(image.hotspot.x * 100)}% ${Math.round(image.hotspot.y * 100)}%` : undefined
}

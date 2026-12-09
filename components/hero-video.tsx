'use client'

import { useEffect, useRef } from 'react'

// Muted background video that loops and plays a bit slower than normal.
// It only loads and plays while it is actually visible on screen: a copy
// hidden with CSS (e.g. the phone version on desktop) never downloads, and
// it pauses when scrolled out of view. Respects "reduce motion".
export function HeroVideo({
  src,
  poster,
  playbackRate = 0.75,
  className = '',
  style,
}: {
  src: string
  poster?: string
  playbackRate?: number
  className?: string
  // e.g. { objectPosition: '40% 45%' } to choose which part stays in view
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // First time visible: attach the source so the download starts
        if (!video.src) {
          video.src = src
          video.load()
        }
        video.playbackRate = playbackRate
        video.play().catch(() => {})
      } else if (video.src) {
        video.pause()
      }
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [src, playbackRate])

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={className}
      style={style}
      onLoadedMetadata={(e) => {
        // playbackRate resets when the source loads
        e.currentTarget.playbackRate = playbackRate
      }}
    />
  )
}

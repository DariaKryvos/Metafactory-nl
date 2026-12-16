'use client'

import { useSyncExternalStore } from 'react'

import { THEME_SCRIPT, THEME_STORAGE_KEY as STORAGE_KEY } from './theme-script'

// The inline theme script for <head> (used in app/layout.tsx). The browser runs
// it once while loading the page, before the first paint, so there's no flash
// of the wrong theme. When React renders it again in the browser (e.g. after
// an error), it gets type="text/plain": React then doesn't warn about a
// <script> it can't run, and it isn't needed anymore (the class on <html>
// stays). suppressHydrationWarning covers the different type attribute.
// Pattern from the Next.js guide "Preventing flash before hydration".
export function ThemeScript() {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
    />
  )
}

// Light/dark switch in the header. The choice is saved in localStorage;
// without a saved choice the site follows the OS setting. The class is set
// before the page paints by THEME_SCRIPT (theme-script.ts) in app/layout.tsx.

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

const isDark = () => document.documentElement.classList.contains('dark')

export function ThemeToggle({ className = '' }: { className?: string }) {
  // false on the server; the real value after hydration
  const dark = useSyncExternalStore(subscribe, isDark, () => false)

  function toggle() {
    const next = !isDark()
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
    } catch {
      // private mode: the switch still works for this page view
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Lichte modus' : 'Donkere modus'}
      title={dark ? 'Lichte modus' : 'Donkere modus'}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 text-foreground transition hover:border-accent hover:text-accent ${className}`}
    >
      {dark ? (
        // Sun
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // Moon
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
        </svg>
      )}
    </button>
  )
}

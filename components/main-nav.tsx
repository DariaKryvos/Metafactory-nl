'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { NavItem } from '@/sanity/lib/types'
import { telHref } from './phone'

function isActive(pathname: string, url: string) {
  if (url === '/') return pathname === '/'
  return pathname === url || pathname.startsWith(`${url}/`)
}

function linkClass(active: boolean) {
  // White text that turns cyan on hover.
  const base = 'font-medium text-foreground transition hover:text-accent'
  return active ? `${base} text-accent` : base
}

// Short cyan bar under the desktop menu item of the current page.
const activeBar =
  "relative after:absolute after:-bottom-3 after:left-1/2 after:h-0.5 after:w-6 after:-translate-x-1/2 after:rounded-full after:bg-accent after:content-['']"

// Texts and contact details for the phone menu, from Global Settings
type MenuExtras = {
  siteName: string
  button: { label: string; url: string } | null
  email: string | null
  phone: string | null
}

export function MainNav({ items, ...extras }: { items: NavItem[] } & MenuExtras) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobile = useCallback(() => setMobileOpen(false), [])

  if (items.length === 0) return null

  return (
    <nav aria-label="Main">
      {/* Desktop: dropdowns open on hover and on keyboard focus */}
      <ul className="hidden items-center gap-10 whitespace-nowrap text-sm xl:flex">
        {items.map((item) => {
          const active = isActive(pathname, item.url)
          return (
            <li key={item._key} className="group relative">
              <Link
                href={item.url}
                aria-current={active ? 'page' : undefined}
                className={`${linkClass(false)} ${active ? activeBar : ''}`}
              >
                {item.label}
              </Link>

              {item.children?.length ? (
                <div className="invisible absolute left-0 top-full z-20 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="min-w-48 rounded-md border border-foreground/15 bg-background py-2 shadow-lg dark:border-zinc-800">
                    {item.children.map((child) => {
                      const childActive = isActive(pathname, child.url)
                      return (
                        <li key={child._key}>
                          <Link
                            href={child.url}
                            aria-current={childActive ? 'page' : undefined}
                            className={`block px-4 py-2 ${linkClass(childActive)}`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>

      {/* Mobile: hamburger button + full-screen menu */}
      <button
        type="button"
        className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-card text-foreground shadow-sm transition hover:border-accent xl:hidden"
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        aria-label="Menu openen"
        onClick={() => setMobileOpen(true)}
      >
        <span aria-hidden="true" className="flex w-5 flex-col items-end gap-[5px]">
          <span className="h-0.5 w-5 rounded-full bg-current" />
          <span className="h-0.5 w-3.5 rounded-full bg-current transition-all group-hover:w-5" />
        </span>
      </button>

      <MobileMenu items={items} pathname={pathname} open={mobileOpen} onClose={closeMobile} {...extras} />
    </nav>
  )
}

// Full-screen dark menu for phones and tablets: big numbered links that
// slide in one after another, with the call-to-action and contact details
// at the bottom. Stays mounted (inert while closed) so it can animate.
function MobileMenu({
  items,
  pathname,
  open,
  onClose,
  siteName,
  button,
  email,
  phone,
}: {
  items: NavItem[]
  pathname: string
  open: boolean
  onClose: () => void
} & MenuExtras) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    // No page scrolling behind the menu
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    // Close after any link click inside the menu. A document listener (capture)
    // still runs when the contact popup intercepts "/contact" links.
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (target?.closest('a') && panelRef.current?.contains(target)) onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onClick, { capture: true })
    panelRef.current?.querySelector<HTMLElement>('[data-close]')?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onClick, { capture: true })
    }
  }, [open, onClose])

  // Close when the viewport grows to the desktop layout
  useEffect(() => {
    if (!open) return
    const query = window.matchMedia('(min-width: 80rem)')
    const onChange = () => query.matches && onClose()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [open, onClose])

  // Staggered entrance per row
  const delay = (index: number) => ({ transitionDelay: open ? `${120 + index * 60}ms` : '0ms' })

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      className={`fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-background text-foreground transition-[opacity,visibility] duration-300 xl:hidden ${
        open ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      {/* Very soft teal and orange glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />

      {/* Top bar: same height and padding as the site header */}
      <div className="relative flex items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-xl font-bold uppercase tracking-tight">
          <Image src="/logos/metafactory-mark-teal.png" alt="" width={4000} height={2048} className="h-8 w-auto" />
          {siteName}
        </Link>
        <button
          type="button"
          data-close
          aria-label="Menu sluiten"
          onClick={onClose}
          className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-card shadow-sm transition hover:border-accent"
        >
          <span aria-hidden="true" className="relative block h-5 w-5">
            <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rotate-45 rounded-full bg-current" />
            <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
          </span>
        </button>
      </div>

      {/* Links */}
      <ul className="relative mt-6 flex-1 px-4 sm:px-6 lg:px-8">
        {items.map((item, index) => {
          const active = isActive(pathname, item.url)
          return (
            <li
              key={item._key}
              style={delay(index)}
              className={`border-b border-foreground/10 transition duration-500 ease-out ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <Link
                href={item.url}
                aria-current={active ? 'page' : undefined}
                className="group flex items-baseline py-4"
              >
                <span
                  className={`text-3xl font-bold tracking-tight transition group-hover:translate-x-1 group-hover:text-accent sm:text-4xl ${
                    active ? 'text-accent' : 'text-foreground'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
              {item.children?.length ? (
                <ul className="-mt-1 flex flex-wrap gap-2 pb-4">
                  {item.children.map((child) => {
                    const childActive = isActive(pathname, child.url)
                    return (
                      <li key={child._key}>
                        <Link
                          href={child.url}
                          aria-current={childActive ? 'page' : undefined}
                          className={`inline-block rounded-full border px-3.5 py-1.5 text-sm transition hover:border-accent hover:text-accent ${
                            childActive ? 'border-accent text-accent' : 'border-foreground/15 text-foreground/75'
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              ) : null}
            </li>
          )
        })}
      </ul>

      {/* Call to action and contact details */}
      <div
        style={delay(items.length)}
        className={`relative mt-10 px-4 pb-8 transition duration-500 ease-out sm:px-6 lg:px-8 ${
          open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        {button ? (
          <Link
            href={button.url}
            className="flex w-full items-center justify-center gap-3 rounded-sm bg-secondary px-6 py-4 font-semibold text-white transition hover:bg-secondary/90"
          >
            {button.label}
            <span aria-hidden="true">↗</span>
          </Link>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-foreground/60">
          {email ? (
            <a href={`mailto:${email}`} className="transition hover:text-accent">
              {email}
            </a>
          ) : null}
          {phone ? (
            <a href={telHref(phone)} className="transition hover:text-accent">
              {phone}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  )
}

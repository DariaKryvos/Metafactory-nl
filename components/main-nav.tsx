'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import type { NavItem } from '@/sanity/lib/types'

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

export function MainNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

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

      {/* Mobile: toggle button + full-width panel with all links expanded */}
      <button
        type="button"
        className="rounded-md border border-foreground/30 px-3 py-1.5 text-sm xl:hidden dark:border-zinc-700"
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        onClick={() => setMobileOpen((open) => !open)}
      >
        {mobileOpen ? 'Close' : 'Menu'}
      </button>

      {mobileOpen ? (
        <ul
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-20 space-y-1 border-b border-foreground/15 bg-background px-4 py-4 xl:hidden dark:border-zinc-800"
        >
          {items.map((item) => (
            <li key={item._key}>
              <Link
                href={item.url}
                aria-current={isActive(pathname, item.url) ? 'page' : undefined}
                className={`block py-2 ${linkClass(isActive(pathname, item.url))}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children?.length ? (
                <ul className="ml-4 border-l border-foreground/15 pl-4 dark:border-zinc-800">
                  {item.children.map((child) => (
                    <li key={child._key}>
                      <Link
                        href={child.url}
                        aria-current={isActive(pathname, child.url) ? 'page' : undefined}
                        className={`block py-2 ${linkClass(isActive(pathname, child.url))}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </nav>
  )
}

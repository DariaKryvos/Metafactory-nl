import { cacheLife } from 'next/cache'
import Image from 'next/image'
import Link from 'next/link'

import { getSettings } from '@/sanity/lib/data'
import { isVisibleLink } from './features'
import { FooterPhoto } from './footer-photo'
import { telHref } from './phone'

// Site footer, shown on every page (see app/(site)/layout.tsx): logo (the
// same as in the header), short description, links, MetaFactory's contact
// details and a colleague photo that changes per page. All texts, links and
// photos come from Sanity (Global Settings → Footer and Contact).

// Current year, cached per day (Cache Components doesn't allow a bare
// new Date() while prerendering)
async function currentYear() {
  'use cache'
  cacheLife('days')
  return new Date().getFullYear()
}

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{children}</p>
}

export async function SiteFooter() {
  const [settings, year] = await Promise.all([getSettings(), currentYear()])
  const siteName = settings?.siteName ?? ''
  const logo = settings?.logo

  // Hidden pages (e.g. Blogs while switched off) are left out of the columns
  const columns = (settings?.footerColumns ?? []).map((column) => ({
    ...column,
    links: (column.links ?? []).filter((link) => isVisibleLink(link.url)),
  }))
  const phone = settings?.contactPhone
  const email = settings?.contactEmail
  const addressLines = settings?.contactAddress?.split('\n').filter(Boolean) ?? []
  const button = settings?.footerButton?.label && settings.footerButton.url ? settings.footerButton : null
  const photos = settings?.footerPhotos ?? []

  return (
    <footer className="bg-[#0a1214] text-white">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        <div className="grid gap-12 py-14 lg:py-20 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.45fr)_minmax(0,0.85fr)] xl:items-center xl:gap-10">
          {/* Logo (same as in the header), description, call to action */}
          <div className="xl:border-r xl:border-white/15 xl:pr-10">
            <Link href="/" className="inline-flex items-center gap-3 text-xl font-bold tracking-tight">
              {logo?.url ? (
                <Image src={logo.url} alt={logo.alt ?? siteName} width={logo.width} height={logo.height} className="h-8 w-auto" />
              ) : (
                <>
                  <Image src="/logos/metafactory-mark-teal.png" alt="" width={4000} height={2048} className="h-8 w-auto" />
                  <span className="uppercase">{siteName}</span>
                </>
              )}
            </Link>
            {settings?.footerTagline ? (
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/80">{settings.footerTagline}</p>
            ) : null}
            {button?.label && button.url ? (
              <Link
                href={button.url}
                className="group mt-8 inline-flex items-center gap-3 rounded-md border border-white/70 px-6 py-3 font-semibold transition hover:border-white hover:bg-white hover:text-[#0a1214]"
              >
                {button.label} <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
              </Link>
            ) : null}
          </div>

          {/* Links + contact details */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 whitespace-nowrap sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column._key} aria-label={column.heading}>
                <ColumnTitle>{column.heading}</ColumnTitle>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link._key}>
                      <Link href={link.url} className="text-white/85 transition hover:text-accent">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            {phone || email || addressLines.length ? (
              <div className="col-span-2 sm:col-span-1">
                {settings?.footerContactHeading ? <ColumnTitle>{settings.footerContactHeading}</ColumnTitle> : null}
                <ul className="mt-5 space-y-3 text-white/85">
                  {phone ? (
                    <li>
                      <a href={telHref(phone)} className="transition hover:text-accent">{phone}</a>
                    </li>
                  ) : null}
                  {email ? (
                    <li>
                      <a href={`mailto:${email}`} className="transition hover:text-accent">{email}</a>
                    </li>
                  ) : null}
                  {addressLines.length ? (
                    <li>
                      {(() => {
                        const lines = addressLines.map((line, index) => (
                          <span key={index} className="block">
                            {line}
                          </span>
                        ))
                        return settings?.contactMapsUrl ? (
                          <a href={settings.contactMapsUrl} target="_blank" rel="noopener noreferrer" className="block leading-snug transition hover:text-accent">
                            {lines}
                          </a>
                        ) : (
                          <span className="block leading-snug">{lines}</span>
                        )
                      })()}
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </div>

          {/* Colleague photo with a slanted left edge (different per page) */}
          {photos.length ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl xl:aspect-[5/4] xl:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
              <FooterPhoto photos={photos} />
            </div>
          ) : null}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/15 py-7 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          {settings?.footerCopyright ? (
            <p>
              © {year} {settings.footerCopyright}
            </p>
          ) : null}
          {settings?.footerLegalLinks?.length ? (
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {settings.footerLegalLinks.map((link, index) => (
                <li key={link._key} className={index > 0 ? 'sm:border-l sm:border-white/25 sm:pl-6' : ''}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  )
}

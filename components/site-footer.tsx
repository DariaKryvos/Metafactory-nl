import { cacheLife } from 'next/cache'
import Image from 'next/image'
import Link from 'next/link'

import { getSettings } from '@/sanity/lib/data'
import { isVisibleLink } from './features'
import { FooterPhoto } from './footer-photo'

// Site footer, shown on every page (see app/(site)/layout.tsx): logo (the
// same as in the header), short description, links, MetaFactory's contact
// details and a colleague photo that changes per page.

const columns = [
  {
    title: 'Diensten',
    links: [
      { label: 'Consultancy', href: '/consultancy' },
      { label: 'OpenJCockpit', href: '/openjcockpit' },
      { label: 'Cases', href: '/cases' },
    ],
  },
  {
    title: 'Over ons',
    links: [
      { label: 'Over MetaFactory', href: '/over-ons' },
      { label: 'Werken bij', href: '/werken-bij' },
      { label: 'Blogs', href: '/blogs' },
    ].filter((link) => isVisibleLink(link.href)),
  },
]

// Contact details from metafactory.nl/contact
const contact = {
  phone: { label: '020 78 70 393', href: 'tel:+31207870393' },
  email: 'info@metafactory.nl',
  address: ['Zekeringsstraat 32 E', '1014 BS Amsterdam'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Zekeringsstraat+32E+1014+BS+Amsterdam',
}

// Policies that exist on metafactory.nl
const legalLinks = [
  { label: 'Informatiebeveiligingsbeleid', href: 'https://metafactory.nl/informatiebeveiligingsbeleid/' },
  { label: 'AI-beleid', href: 'https://metafactory.nl/ai-beleid/' },
]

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
  const siteName = settings?.siteName ?? 'MetaFactory'
  const logo = settings?.logo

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
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/80">
              Software-engineering, AI en design voor organisaties met impact.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-md border border-white/70 px-6 py-3 font-semibold transition hover:border-white hover:bg-white hover:text-[#0a1214]"
            >
              Plan een gesprek <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>

          {/* Links + contact details */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 whitespace-nowrap sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <ColumnTitle>{column.title}</ColumnTitle>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-white/85 transition hover:text-accent">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <ColumnTitle>Contact</ColumnTitle>
              <ul className="mt-5 space-y-3 text-white/85">
                <li>
                  <a href={contact.phone.href} className="transition hover:text-accent">{contact.phone.label}</a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="transition hover:text-accent">{contact.email}</a>
                </li>
                <li>
                  <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="block leading-snug transition hover:text-accent">
                    {contact.address[0]}
                    <br />
                    {contact.address[1]}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Colleague photo with a slanted left edge (different per page) */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl xl:aspect-[5/4] xl:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
            <FooterPhoto />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/15 py-7 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} MetaFactory B.V.</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((link, index) => (
              <li key={link.href} className={index > 0 ? 'sm:border-l sm:border-white/25 sm:pl-6' : ''}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

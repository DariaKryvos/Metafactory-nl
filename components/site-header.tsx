import Image from 'next/image'
import Link from 'next/link'

import { getSettings } from '@/sanity/lib/data'
import { isVisibleLink } from './features'
import { MainNav } from './main-nav'
import { ThemeToggle } from './theme-toggle'

export async function SiteHeader() {
  const settings = await getSettings()
  const siteName = settings?.siteName ?? 'MetaFactory'
  const logo = settings?.logo

  return (
    <header className="relative bg-background">
      {/* Same width as the homepage content, so logo and button line up with it */}
      <div className="mx-auto flex max-w-[1360px] items-center gap-6 px-4 py-5 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        <Link href="/" className="flex items-center gap-3 text-xl font-bold tracking-tight">
          {logo?.url ? (
            <Image
              src={logo.url}
              alt={logo.alt ?? siteName}
              width={logo.width}
              height={logo.height}
              className="h-8 w-auto"
              fetchPriority="high"
            />
          ) : (
            <>
              {/* Brand mark from /public/logos; alt is empty because the
                  site name next to it already says what it is. */}
              <Image
                src="/logos/metafactory-mark-teal.png"
                alt=""
                width={4000}
                height={2048}
                className="h-8 w-auto"
                fetchPriority="high"
              />
              <span className="uppercase text-foreground">{siteName}</span>
            </>
          )}
        </Link>

        {/* Right side: menu, then the call-to-action button */}
        <div className="ml-auto flex items-center gap-3 xl:gap-12">
          <MainNav items={(settings?.navigation ?? []).filter((item) => isVisibleLink(item.url))} />
          <ThemeToggle className="order-first xl:order-none" />

          {/* Orange outline button; fills orange on hover */}
          <Link
            href="/contact"
            className="hidden items-center gap-3 rounded-sm border border-secondary px-5 py-2.5 whitespace-nowrap text-sm font-semibold text-foreground transition hover:bg-secondary hover:text-white xl:inline-flex"
          >
            Plan een gesprek
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

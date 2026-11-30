import Image from 'next/image'
import Link from 'next/link'

import { getSettings } from '@/sanity/lib/data'
import { MainNav } from './main-nav'

export async function SiteHeader() {
  const settings = await getSettings()
  const siteName = settings?.siteName ?? 'MetaFactory'
  const logo = settings?.logo

  return (
    <header className="relative border-b border-zinc-200 bg-background dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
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
                className="h-7 w-auto"
                fetchPriority="high"
              />
              <span className="uppercase tracking-wide text-foreground">{siteName}</span>
            </>
          )}
        </Link>

        <MainNav items={settings?.navigation ?? []} />
      </div>
    </header>
  )
}

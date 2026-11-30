import { SiteHeader } from '@/components/site-header'
import { SanityLive } from '@/sanity/lib/live'

// Layout for the public website. It lives in the (site) route group so the
// header is NOT rendered around the Sanity Studio at /studio.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SanityLive />
    </>
  )
}

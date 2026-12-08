import { ContactDialog } from '@/components/contact-dialog'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SanityLive } from '@/sanity/lib/live'

// Layout for the public website. It lives in the (site) route group so the
// header is NOT rendered around the Sanity Studio at /studio.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
      {/* "Plan een gesprek" popup; opens for every link to /contact */}
      <ContactDialog />
      <SanityLive />
    </>
  )
}

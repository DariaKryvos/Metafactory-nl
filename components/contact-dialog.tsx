'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

import { sendRequest } from '@/app/actions/send-request'
import type { FormsContent } from '@/sanity/lib/types'
import { telHref } from './phone'
import { TextWithPhoneLinks } from './phone-text'

// "Plan een gesprek": MetaFactory contact form with contact details.
// - <ContactPanel> is the content (logo, steps, contact details, form). It is
//   used on the /contact page and inside the popup.
// - <ContactDialog> is rendered once in the site layout and opens the panel
//   as a popup for every click on a link to /contact. If JavaScript isn't
//   ready yet, the link simply goes to the /contact page.
// All texts come from Sanity (the "Forms" document); the phone number, e-mail
// and address from Global Settings → Contact. On submit the form is sent in
// the background by the server (app/actions/send-request.ts) to the
// recipient set in the Studio; the visitor's e-mail program is never opened.

const TRIGGER_SELECTOR = 'a[href="/contact"]'

// Topic to pre-select: the option whose pages match the current page,
// otherwise the option without pages (the default)
function topicForPath(forms: FormsContent, pathname: string) {
  const topics = forms.gesprekTopics ?? []
  return (
    topics.find((topic) => topic.paths?.some((path) => pathname.startsWith(path))) ??
    topics.find((topic) => !topic.paths?.length) ??
    topics[0]
  )?.label
}

function LineIcon({ className = 'h-6 w-6', children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

// Icons for the steps (chosen per step in the Studio)
const stepIcons: Record<string, React.ReactNode> = {
  target: (
    <LineIcon>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </LineIcon>
  ),
  layers: (
    <LineIcon>
      <path d="M12 3 3 7.5 12 12l9-4.5z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </LineIcon>
  ),
  calendar: (
    <LineIcon>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </LineIcon>
  ),
}

const fieldClass =
  'mt-1.5 w-full rounded-md border border-foreground/15 bg-card px-3.5 py-2.5 font-normal text-foreground outline-none transition placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/25'

// "(optioneel)" after a label, when filled in
function Optional({ forms }: { forms: FormsContent }) {
  return forms.optionalLabel ? <span className="font-normal text-foreground/50"> {forms.optionalLabel}</span> : null
}

// ── Panel (page + popup) ────────────────────────────────────────────────

export function ContactPanel({
  forms,
  initialTopic,
  onClose,
  titleId,
  headingAs: Heading = 'h2',
}: {
  forms: FormsContent
  initialTopic?: string
  onClose?: () => void
  titleId?: string
  headingAs?: 'h1' | 'h2'
}) {
  const pathname = usePathname()
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [topic, setTopic] = useState(initialTopic ?? topicForPath(forms, pathname) ?? '')
  const dateRef = useRef<HTMLInputElement>(null)

  const contact = forms.contact
  const addressLines = contact?.contactAddress?.split('\n').filter(Boolean) ?? []
  const topics = forms.gesprekTopics ?? []

  // No dates in the past. Today's date is set in the browser (not while
  // rendering on the server) directly on the date field.
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = new Date().toISOString().slice(0, 10)
  }, [])

  // preventDefault: the browser itself never submits or navigates anywhere;
  // the server sends the e-mail and we only show the result.
  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setFailed(false)
    try {
      const result = await sendRequest('gesprek', Object.fromEntries(new FormData(event.currentTarget)))
      if (result.ok) setSent(true)
      else setFailed(true)
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="relative grid md:grid-cols-[0.85fr_1.15fr]">
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Sluiten"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full text-xl text-foreground/70 transition hover:bg-foreground/5 hover:text-foreground"
        >
          ✕
        </button>
      ) : null}

      {/* Left: MetaFactory logo, heading, what to expect, contact details */}
      <div className="relative isolate overflow-hidden p-8 sm:p-10 md:border-r md:border-foreground/10">
        {/* Soft teal wave in the bottom-left corner */}
        <div aria-hidden="true" className="absolute -bottom-24 -left-16 -z-10 h-56 w-[140%] rounded-[50%] bg-gradient-to-tr from-accent/25 via-accent/10 to-transparent" />

        <div className="flex items-center gap-2.5">
          <Image src="/logos/metafactory-mark-teal.png" alt="" width={4000} height={2048} className="h-7 w-auto" />
          {contact?.siteName ? <span className="text-xl font-bold tracking-tight">{contact.siteName}</span> : null}
        </div>

        {forms.gesprekHeading ? (
          <Heading id={titleId} className="mt-8 text-4xl font-bold leading-[1.05] tracking-tight">
            {forms.gesprekHeading}
          </Heading>
        ) : null}
        {forms.gesprekIntro ? <p className="mt-4 leading-relaxed text-foreground/70">{forms.gesprekIntro}</p> : null}

        {forms.gesprekSteps?.length ? (
          <ul className="mt-8 space-y-4">
            {forms.gesprekSteps.map((step) => (
              <li key={step._key} className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                  {step.icon ? stepIcons[step.icon] : null}
                </span>
                <span className="text-foreground/85">{step.text}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Direct contact details (Global Settings → Contact) */}
        {contact?.contactPhone || contact?.contactEmail || addressLines.length ? (
          <div className="mt-8 border-t border-foreground/10 pt-6">
            {forms.directContactLabel ? (
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground/60">{forms.directContactLabel}</p>
            ) : null}
            <ul className="mt-4 space-y-3 text-sm">
              {contact?.contactPhone ? (
                <li>
                  <a href={telHref(contact.contactPhone)} className="flex items-center gap-3 font-medium text-foreground transition hover:text-accent">
                    <LineIcon className="h-5 w-5 shrink-0 text-accent">
                      <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4Z" />
                    </LineIcon>
                    {contact.contactPhone}
                  </a>
                </li>
              ) : null}
              {contact?.contactEmail ? (
                <li>
                  <a href={`mailto:${contact.contactEmail}`} className="flex items-center gap-3 font-medium text-foreground transition hover:text-accent">
                    <LineIcon className="h-5 w-5 shrink-0 text-accent">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m4 7 8 6 8-6" />
                    </LineIcon>
                    {contact.contactEmail}
                  </a>
                </li>
              ) : null}
              {addressLines.length ? (
                <li>
                  <a
                    href={contact?.contactMapsUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 font-medium text-foreground transition hover:text-accent"
                  >
                    <LineIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent">
                      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                      <circle cx="12" cy="10" r="2.3" />
                    </LineIcon>
                    <span>
                      {addressLines.map((line, index) => (
                        <span key={index} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>

      {/* Right: the form, or a thank-you after sending */}
      <div className="p-8 sm:p-10">
        {sent ? (
          <div className="flex h-full flex-col justify-center py-10">
            {forms.gesprekThanksHeading ? <p className="text-3xl font-bold tracking-tight">{forms.gesprekThanksHeading}</p> : null}
            {forms.gesprekThanksText ? <p className="mt-3 leading-relaxed text-foreground/75">{forms.gesprekThanksText}</p> : null}
            {onClose && forms.closeLabel ? (
              <button
                type="button"
                onClick={onClose}
                className="mt-8 self-start rounded-md border border-foreground/20 px-5 py-2.5 font-semibold transition hover:border-accent hover:text-accent"
              >
                {forms.closeLabel}
              </button>
            ) : null}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 md:pt-0">
            <label className="block text-sm font-semibold">
              {forms.nameLabel} <span className="text-secondary">*</span>
              <input name="name" required autoComplete="name" placeholder={forms.namePlaceholder ?? undefined} className={fieldClass} />
            </label>
            <label className="block text-sm font-semibold">
              {forms.emailLabel} <span className="text-secondary">*</span>
              <input name="email" type="email" required autoComplete="email" placeholder={forms.emailPlaceholder ?? undefined} className={fieldClass} />
            </label>
            <label className="block text-sm font-semibold">
              {forms.organisationLabel} <span className="text-secondary">*</span>
              <input name="organisation" required autoComplete="organization" placeholder={forms.organisationPlaceholder ?? undefined} className={fieldClass} />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              {topics.length ? (
                <label className="block text-sm font-semibold">
                  {forms.topicLabel}
                  <span className="relative block">
                    <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} className={`${fieldClass} appearance-none pr-10`}>
                      {topics.map((option) => (
                        <option key={option._key}>{option.label}</option>
                      ))}
                    </select>
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-3.5 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-foreground/60" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </label>
              ) : null}
              <label className="block text-sm font-semibold">
                {forms.dateLabel}
                <input ref={dateRef} name="date" type="date" className={fieldClass} />
              </label>
            </div>

            <label className="block text-sm font-semibold">
              {forms.messageLabel}
              <Optional forms={forms} />
              <textarea name="message" rows={3} placeholder={forms.messagePlaceholder ?? undefined} className={`${fieldClass} resize-y`} />
            </label>

            {/* Hidden from people; spam bots fill it in (checked on the server) */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            {failed && forms.errorText ? (
              <p role="alert" className="rounded-md bg-secondary/10 px-4 py-3 text-sm text-foreground">
                <TextWithPhoneLinks text={forms.errorText} />
              </p>
            ) : null}

            <button
              type="submit"
              disabled={sending}
              className="mt-2 inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-3.5 font-semibold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
            >
              {sending ? forms.sendingLabel : forms.gesprekButton} <span aria-hidden="true">↗</span>
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

// ── Popup ───────────────────────────────────────────────────────────────

export function ContactDialog({ forms }: { forms: FormsContent }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  // New key per opening, so the panel starts fresh (empty form, right topic)
  const [opening, setOpening] = useState<{ key: number; topic?: string }>({ key: 0 })
  const titleId = useId()

  // Open for any click on a /contact link anywhere on the site. Listens in the
  // capture phase and stops the event, so Next.js <Link> never starts
  // navigating to /contact. Ctrl/Cmd-click still opens the page normally.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest?.(TRIGGER_SELECTOR)
      if (!link || window.location.pathname === '/contact') return
      event.preventDefault()
      event.stopPropagation()
      setOpening((previous) => ({ key: previous.key + 1, topic: topicForPath(forms, window.location.pathname) }))
      dialogRef.current?.showModal()
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [forms])

  // Close when navigating to another page
  useEffect(() => {
    dialogRef.current?.close()
  }, [pathname])

  function close() {
    dialogRef.current?.close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={(event) => {
        // Click on the dimmed backdrop (outside the panel) closes the popup
        if (event.target === event.currentTarget) close()
      }}
      className="m-auto w-[min(94vw,980px)] max-h-[92vh] overflow-y-auto rounded-2xl bg-card p-0 text-foreground shadow-2xl backdrop:bg-[#0e1726]/55 backdrop:backdrop-blur-sm"
    >
      <ContactPanel key={opening.key} forms={forms} initialTopic={opening.topic} onClose={close} titleId={titleId} />
    </dialog>
  )
}

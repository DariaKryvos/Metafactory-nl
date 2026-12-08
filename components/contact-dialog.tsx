'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

// "Plan een gesprek": MetaFactory contact form with contact details.
// - <ContactPanel> is the content (logo, steps, contact details, form). It is
//   used on the /contact page and inside the popup.
// - <ContactDialog> is rendered once in the site layout and opens the panel
//   as a popup for every click on a link to /contact. If JavaScript isn't
//   ready yet, the link simply goes to the /contact page.
// There is no form backend yet: on submit the visitor's e-mail program opens
// with a pre-filled message to CONTACT_EMAIL.

const CONTACT_EMAIL = 'info@metafactory.nl'
const TRIGGER_SELECTOR = 'a[href="/contact"]'

// Contact details from metafactory.nl/contact
const PHONE = { label: '020 78 70 393', href: 'tel:+31207870393' }
const ADDRESS = {
  lines: ['Zekeringsstraat 32 E', '1014 BS Amsterdam'],
  href: 'https://www.google.com/maps/search/?api=1&query=Zekeringsstraat+32E+1014+BS+Amsterdam',
}

const topics = ['OpenJCockpit', 'Consultancy', 'Werken bij', 'Iets anders']

// Pre-select the topic that fits the current page
function topicForPath(pathname: string) {
  if (pathname.startsWith('/openjcockpit')) return 'OpenJCockpit'
  if (pathname.startsWith('/werken-bij')) return 'Werken bij'
  if (pathname.startsWith('/consultancy')) return 'Consultancy'
  return 'Iets anders'
}

function LineIcon({ className = 'h-6 w-6', children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const steps = [
  {
    text: 'Bespreek jouw doelen en uitdagingen',
    icon: (
      <LineIcon>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1" />
      </LineIcon>
    ),
  },
  {
    text: 'Ontvang een passende aanpak',
    icon: (
      <LineIcon>
        <path d="M12 3 3 7.5 12 12l9-4.5z" />
        <path d="m3 12 9 4.5 9-4.5" />
        <path d="m3 16.5 9 4.5 9-4.5" />
      </LineIcon>
    ),
  },
  {
    text: 'Kies een moment dat jou uitkomt',
    icon: (
      <LineIcon>
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </LineIcon>
    ),
  },
]

const fieldClass =
  'mt-1.5 w-full rounded-md border border-foreground/15 bg-white px-3.5 py-2.5 font-normal text-foreground outline-none transition placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/25'

function formatDate(value: string) {
  if (!value) return ''
  return new Intl.DateTimeFormat('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${value}T12:00:00`),
  )
}

// ── Panel (page + popup) ────────────────────────────────────────────────

export function ContactPanel({
  initialTopic,
  onClose,
  titleId,
  headingAs: Heading = 'h2',
}: {
  initialTopic?: string
  onClose?: () => void
  titleId?: string
  headingAs?: 'h1' | 'h2'
}) {
  const pathname = usePathname()
  const [sent, setSent] = useState(false)
  const [topic, setTopic] = useState(initialTopic ?? topicForPath(pathname))
  const dateRef = useRef<HTMLInputElement>(null)

  // No dates in the past. Today's date is set in the browser (not while
  // rendering on the server) directly on the date field.
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = new Date().toISOString().slice(0, 10)
  }, [])

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()

    const subject = `Gesprek aanvragen – ${value('organisation')}`
    const body = [
      'Hallo MetaFactory,',
      '',
      'Ik wil graag een gesprek inplannen.',
      '',
      `Naam: ${value('name')}`,
      `E-mail: ${value('email')}`,
      `Organisatie: ${value('organisation')}`,
      `Onderwerp: ${value('topic')}`,
      value('date') ? `Voorkeursdatum: ${formatDate(value('date'))}` : null,
      value('message') ? `\nBericht:\n${value('message')}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n')

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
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
          <span className="text-xl font-bold tracking-tight">MetaFactory</span>
        </div>

        <Heading id={titleId} className="mt-8 text-4xl font-bold leading-[1.05] tracking-tight">
          Plan een gesprek
        </Heading>
        <p className="mt-4 leading-relaxed text-foreground/70">
          Ontdek hoe MetaFactory en OpenJCockpit kunnen bijdragen aan jouw organisatie.
        </p>

        <ul className="mt-8 space-y-4">
          {steps.map((step) => (
            <li key={step.text} className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">{step.icon}</span>
              <span className="text-foreground/85">{step.text}</span>
            </li>
          ))}
        </ul>

        {/* Direct contact details */}
        <div className="mt-8 border-t border-foreground/10 pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-foreground/60">Liever direct contact?</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={PHONE.href} className="flex items-center gap-3 font-medium text-foreground transition hover:text-accent">
                <LineIcon className="h-5 w-5 shrink-0 text-accent">
                  <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4Z" />
                </LineIcon>
                {PHONE.label}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 font-medium text-foreground transition hover:text-accent">
                <LineIcon className="h-5 w-5 shrink-0 text-accent">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </LineIcon>
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a href={ADDRESS.href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 font-medium text-foreground transition hover:text-accent">
                <LineIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent">
                  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                  <circle cx="12" cy="10" r="2.3" />
                </LineIcon>
                <span>
                  {ADDRESS.lines[0]}
                  <br />
                  {ADDRESS.lines[1]}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Right: the form, or a thank-you after sending */}
      <div className="p-8 sm:p-10">
        {sent ? (
          <div className="flex h-full flex-col justify-center py-10">
            <p className="text-3xl font-bold tracking-tight">Bedankt!</p>
            <p className="mt-3 leading-relaxed text-foreground/75">
              Je e-mailprogramma is geopend met je aanvraag. Verstuur het bericht en we nemen snel contact met je op.
              Lukt dat niet? Mail ons direct op{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-accent underline underline-offset-4">
                {CONTACT_EMAIL}
              </a>{' '}
              of bel {PHONE.label}.
            </p>
            {onClose ? (
              <button
                type="button"
                onClick={onClose}
                className="mt-8 self-start rounded-md border border-foreground/20 px-5 py-2.5 font-semibold transition hover:border-accent hover:text-accent"
              >
                Sluiten
              </button>
            ) : null}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 md:pt-0">
            <label className="block text-sm font-semibold">
              Naam <span className="text-secondary">*</span>
              <input name="name" required autoComplete="name" placeholder="Voor- en achternaam" className={fieldClass} />
            </label>
            <label className="block text-sm font-semibold">
              Zakelijk e-mailadres <span className="text-secondary">*</span>
              <input name="email" type="email" required autoComplete="email" placeholder="naam@organisatie.nl" className={fieldClass} />
            </label>
            <label className="block text-sm font-semibold">
              Organisatie <span className="text-secondary">*</span>
              <input name="organisation" required autoComplete="organization" placeholder="Naam van je organisatie" className={fieldClass} />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold">
                Onderwerp
                <span className="relative block">
                  <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} className={`${fieldClass} appearance-none pr-10`}>
                    {topics.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-3.5 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-foreground/60" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </label>
              <label className="block text-sm font-semibold">
                Voorkeursdatum
                <input ref={dateRef} name="date" type="date" className={fieldClass} />
              </label>
            </div>

            <label className="block text-sm font-semibold">
              Bericht <span className="font-normal text-foreground/50">(optioneel)</span>
              <textarea name="message" rows={3} placeholder="Waar wil je het graag over hebben?" className={`${fieldClass} resize-y`} />
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex items-center gap-3 rounded-md bg-secondary px-7 py-3.5 font-semibold text-white transition hover:brightness-110"
            >
              Plan een gesprek <span aria-hidden="true">↗</span>
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

// ── Popup ───────────────────────────────────────────────────────────────

export function ContactDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  // New key per opening, so the panel starts fresh (empty form, right topic)
  const [opening, setOpening] = useState({ key: 0, topic: 'Iets anders' })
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
      setOpening((previous) => ({ key: previous.key + 1, topic: topicForPath(window.location.pathname) }))
      dialogRef.current?.showModal()
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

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
      className="m-auto w-[min(94vw,980px)] max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-0 text-foreground shadow-2xl backdrop:bg-[#0e1726]/55 backdrop:backdrop-blur-sm"
    >
      <ContactPanel key={opening.key} initialTopic={opening.topic} onClose={close} titleId={titleId} />
    </dialog>
  )
}

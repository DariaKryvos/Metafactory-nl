'use client'

import Image from 'next/image'
import { useId, useRef, useState } from 'react'

// "Plan een demo" button that opens a popup with a short demo request form.
// There is no form backend yet: on submit the visitor's e-mail program opens
// with a pre-filled message to DEMO_EMAIL, and the popup shows a thank-you.

const DEMO_EMAIL = 'info@metafactory.nl'

const topics = [
  'Kennismaking met OpenJCockpit',
  'Self-hosting en infrastructuur',
  'AI-modellen en autonomie',
  'Overheid en compliance',
  'Iets anders',
]

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

const inputClass =
  'mt-1.5 w-full rounded-md border border-foreground/15 bg-white px-3.5 py-2.5 text-foreground outline-none transition placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/25'

export function DemoRequest({ label = 'Plan een demo', className }: { label?: string; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [sent, setSent] = useState(false)
  const titleId = useId()

  function open() {
    setSent(false)
    dialogRef.current?.showModal()
  }

  function close() {
    dialogRef.current?.close()
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const organisation = String(data.get('organisation') ?? '')
    const topic = String(data.get('topic') ?? '')

    const subject = `Demo-aanvraag OpenJCockpit – ${organisation}`
    const body = [
      'Hallo MetaFactory,',
      '',
      'Ik wil graag een demo van OpenJCockpit.',
      '',
      `Naam: ${name}`,
      `E-mail: ${email}`,
      `Organisatie: ${organisation}`,
      topic ? `Interesse: ${topic}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n')

    window.location.href = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <button type="button" onClick={open} className={className}>
        {label} <ArrowUpRight />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // Click on the dimmed backdrop (outside the panel) closes the popup
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
        className="m-auto w-[min(94vw,880px)] max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-0 text-foreground shadow-2xl backdrop:bg-[#0e1726]/55 backdrop:backdrop-blur-sm"
      >
        <div className="relative grid md:grid-cols-[0.9fr_1.1fr]">
          <button
            type="button"
            onClick={close}
            aria-label="Sluiten"
            className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full text-xl text-foreground/70 transition hover:bg-foreground/5 hover:text-foreground"
          >
            ✕
          </button>

          {/* Left: short pitch with the official OpenJCockpit logo */}
          <div className="flex flex-col bg-[#e9f5f5] p-8 sm:p-10">
            <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-accent">
              <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
              OpenJCockpit
            </p>
            <h2 id={titleId} className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight">
              Ervaar <span className="text-accent">OpenJCockpit.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/75">
              Ontdek in een persoonlijke demo hoe OpenJCockpit aansluit op jouw ontwikkelproces, infrastructuur en
              gewenste mate van autonomie.
            </p>
            <div className="mt-8 overflow-hidden rounded-xl bg-white p-4 shadow-sm ring-1 ring-foreground/5 md:mt-auto">
              <Image
                src="/images/openjcockpit-logo.png"
                alt="OpenJCockpit-logo: een piloot in de cockpit"
                width={1000}
                height={568}
                sizes="(min-width: 768px) 360px, 90vw"
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* Right: the form, or a thank-you after sending */}
          <div className="p-8 sm:p-10">
            {sent ? (
              <div className="flex h-full flex-col justify-center py-10">
                <p className="text-3xl font-bold tracking-tight">Bedankt!</p>
                <p className="mt-3 leading-relaxed text-foreground/75">
                  Je e-mailprogramma is geopend met je aanvraag. Verstuur het bericht en we nemen snel contact met je
                  op. Lukt dat niet? Mail ons direct op{' '}
                  <a href={`mailto:${DEMO_EMAIL}`} className="font-medium text-accent underline underline-offset-4">
                    {DEMO_EMAIL}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-8 self-start rounded-md border border-foreground/20 px-5 py-2.5 font-semibold transition hover:border-accent hover:text-accent"
                >
                  Sluiten
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="pr-10 text-2xl font-bold tracking-tight">Vraag een demo aan</p>

                <div className="mt-6 space-y-4">
                  <label className="block text-sm font-semibold">
                    Naam <span className="text-secondary">*</span>
                    <input name="name" required autoComplete="name" placeholder="Voor- en achternaam" className={`${inputClass} font-normal`} />
                  </label>
                  <label className="block text-sm font-semibold">
                    Zakelijk e-mailadres <span className="text-secondary">*</span>
                    <input name="email" type="email" required autoComplete="email" placeholder="naam@organisatie.nl" className={`${inputClass} font-normal`} />
                  </label>
                  <label className="block text-sm font-semibold">
                    Organisatie <span className="text-secondary">*</span>
                    <input name="organisation" required autoComplete="organization" placeholder="Naam van je organisatie" className={`${inputClass} font-normal`} />
                  </label>
                  <label className="block text-sm font-semibold">
                    Waar ben je in geïnteresseerd? <span className="font-normal text-foreground/50">(optioneel)</span>
                    <span className="relative block">
                      <select name="topic" defaultValue="" className={`${inputClass} appearance-none pr-10 font-normal`}>
                        <option value="">Kies een onderwerp</option>
                        {topics.map((topic) => (
                          <option key={topic}>{topic}</option>
                        ))}
                      </select>
                      {/* Dropdown arrow (the native one is hidden by appearance-none) */}
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-3.5 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-foreground/60" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-md bg-secondary px-6 py-3.5 font-semibold text-white transition hover:brightness-110"
                >
                  Vraag een demo aan <span aria-hidden="true">→</span>
                </button>
                <p className="mt-4 text-center text-xs leading-relaxed text-foreground/55">
                  We gebruiken je gegevens alleen om contact met je op te nemen over je demo-aanvraag.
                </p>
              </form>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}

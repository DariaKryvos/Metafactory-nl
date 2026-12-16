'use client'

import Image from 'next/image'
import { useId, useRef, useState } from 'react'

import { sendRequest } from '@/app/actions/send-request'
import { Eyebrow } from './eyebrow'

// "Plan een demo" button that opens a popup with a short demo request form.
// On submit the form is sent in the background by the server
// (app/actions/send-request.ts) through MetaFactory's Microsoft 365 to
// openjcockpit@metafactory.nl, and the popup shows a thank-you. The visitor's own
// e-mail program is never opened.

const PHONE_LABEL = '020 78 70 393'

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
  'mt-1.5 w-full rounded-md border border-foreground/15 bg-card px-3.5 py-2.5 text-foreground outline-none transition placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/25'

export function DemoRequest({ label = 'Plan een demo', className }: { label?: string; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const titleId = useId()

  function open() {
    setSent(false)
    setFailed(false)
    dialogRef.current?.showModal()
  }

  function close() {
    dialogRef.current?.close()
  }

  // preventDefault: the browser itself never submits or navigates anywhere;
  // the server sends the e-mail and we only show the result.
  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setFailed(false)
    try {
      const result = await sendRequest('demo', Object.fromEntries(new FormData(event.currentTarget)))
      if (result.ok) setSent(true)
      else setFailed(true)
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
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
        className="m-auto w-[min(94vw,880px)] max-h-[92vh] overflow-y-auto rounded-2xl bg-card p-0 text-foreground shadow-2xl backdrop:bg-[#0e1726]/55 backdrop:backdrop-blur-sm"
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
          <div className="flex flex-col bg-surface-teal p-8 sm:p-10">
            <Eyebrow>OpenJCockpit</Eyebrow>
            <h2 id={titleId} className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight">
              Ervaar <span className="text-accent">OpenJCockpit.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/75">
              Ontdek in een persoonlijke demo hoe OpenJCockpit aansluit op jouw ontwikkelproces, infrastructuur en
              gewenste mate van autonomie.
            </p>
            <div className="mt-8 overflow-hidden rounded-xl bg-card p-4 shadow-sm ring-1 ring-foreground/5 md:mt-auto">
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
                  We hebben je demo-aanvraag ontvangen en nemen zo snel mogelijk contact met je op om een moment in te
                  plannen.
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

                {/* Hidden from people; spam bots fill it in (checked on the server) */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                {failed ? (
                  <p role="alert" className="mt-5 rounded-md bg-secondary/10 px-4 py-3 text-sm text-foreground">
                    Versturen is niet gelukt. Probeer het opnieuw of bel ons op {PHONE_LABEL}.
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-md bg-secondary px-6 py-3.5 font-semibold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                >
                  {sending ? 'Versturen…' : 'Vraag een demo aan'} <span aria-hidden="true">→</span>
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

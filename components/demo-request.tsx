'use client'

import Image from 'next/image'
import { useId, useRef, useState } from 'react'

import { sendRequest } from '@/app/actions/send-request'
import type { FormsContent } from '@/sanity/lib/types'
import { Eyebrow } from './eyebrow'
import { TextWithPhoneLinks } from './phone-text'

// "Plan een demo" button that opens a popup with a short demo request form.
// All texts and the image come from Sanity (the "Forms" document → Plan een
// demo). On submit the form is sent in the background by the server
// (app/actions/send-request.ts) to the recipient set in the Studio, and the
// popup shows a thank-you. The visitor's e-mail program is never opened.

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

const inputClass =
  'mt-1.5 w-full rounded-md border border-foreground/15 bg-card px-3.5 py-2.5 text-foreground outline-none transition placeholder:text-foreground/40 focus:border-accent focus:ring-2 focus:ring-accent/25'

export function DemoRequest({ forms, label, className }: { forms: FormsContent; label: string; className?: string }) {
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

  const image = forms.demoImage?.url ? forms.demoImage : null
  const topics = forms.demoTopics ?? []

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

          {/* Left: short pitch with an image (the OpenJCockpit logo) */}
          <div className="flex flex-col bg-surface-teal p-8 sm:p-10">
            {forms.demoEyebrow ? <Eyebrow>{forms.demoEyebrow}</Eyebrow> : null}
            {forms.demoHeading || forms.demoHighlight ? (
              <h2 id={titleId} className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight">
                {forms.demoHeading}
                {forms.demoHighlight ? (
                  <>
                    {' '}
                    <span className="text-accent">{forms.demoHighlight}</span>
                  </>
                ) : null}
              </h2>
            ) : null}
            {forms.demoIntro ? <p className="mt-4 leading-relaxed text-foreground/75">{forms.demoIntro}</p> : null}
            {image?.url ? (
              <div className="mt-8 overflow-hidden rounded-xl bg-card p-4 shadow-sm ring-1 ring-foreground/5 md:mt-auto">
                <Image
                  src={image.url}
                  alt={image.alt ?? ''}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 768px) 360px, 90vw"
                  className="h-auto w-full"
                />
              </div>
            ) : null}
          </div>

          {/* Right: the form, or a thank-you after sending */}
          <div className="p-8 sm:p-10">
            {sent ? (
              <div className="flex h-full flex-col justify-center py-10">
                {forms.demoThanksHeading ? <p className="text-3xl font-bold tracking-tight">{forms.demoThanksHeading}</p> : null}
                {forms.demoThanksText ? <p className="mt-3 leading-relaxed text-foreground/75">{forms.demoThanksText}</p> : null}
                {forms.closeLabel ? (
                  <button
                    type="button"
                    onClick={close}
                    className="mt-8 self-start rounded-md border border-foreground/20 px-5 py-2.5 font-semibold transition hover:border-accent hover:text-accent"
                  >
                    {forms.closeLabel}
                  </button>
                ) : null}
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {forms.demoFormHeading ? <p className="pr-10 text-2xl font-bold tracking-tight">{forms.demoFormHeading}</p> : null}

                <div className="mt-6 space-y-4">
                  <label className="block text-sm font-semibold">
                    {forms.nameLabel} <span className="text-secondary">*</span>
                    <input name="name" required autoComplete="name" placeholder={forms.namePlaceholder ?? undefined} className={`${inputClass} font-normal`} />
                  </label>
                  <label className="block text-sm font-semibold">
                    {forms.emailLabel} <span className="text-secondary">*</span>
                    <input name="email" type="email" required autoComplete="email" placeholder={forms.emailPlaceholder ?? undefined} className={`${inputClass} font-normal`} />
                  </label>
                  <label className="block text-sm font-semibold">
                    {forms.organisationLabel} <span className="text-secondary">*</span>
                    <input name="organisation" required autoComplete="organization" placeholder={forms.organisationPlaceholder ?? undefined} className={`${inputClass} font-normal`} />
                  </label>
                  {topics.length ? (
                    <label className="block text-sm font-semibold">
                      {forms.interestLabel}
                      {forms.optionalLabel ? <span className="font-normal text-foreground/50"> {forms.optionalLabel}</span> : null}
                      <span className="relative block">
                        <select name="topic" defaultValue="" className={`${inputClass} appearance-none pr-10 font-normal`}>
                          <option value="">{forms.interestPlaceholder}</option>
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
                  ) : null}
                </div>

                {/* Hidden from people; spam bots fill it in (checked on the server) */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                {failed && forms.errorText ? (
                  <p role="alert" className="mt-5 rounded-md bg-secondary/10 px-4 py-3 text-sm text-foreground">
                    <TextWithPhoneLinks text={forms.errorText} />
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-md bg-secondary px-6 py-3.5 font-semibold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                >
                  {sending ? forms.sendingLabel : forms.demoButton} <span aria-hidden="true">→</span>
                </button>
                {forms.demoPrivacy ? (
                  <p className="mt-4 text-center text-xs leading-relaxed text-foreground/55">{forms.demoPrivacy}</p>
                ) : null}
              </form>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}

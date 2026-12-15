'use server'

// Sends the website forms ("Plan een gesprek", "Plan een demo") as an e-mail
// to MetaFactory via Resend (https://resend.com), so visitors don't need
// their own e-mail program.
//
// Environment variables (set them in .env.local and in Vercel):
// - RESEND_API_KEY  secret API key from resend.com (required in production)
// - CONTACT_FROM    sender, e.g. "MetaFactory website <website@metafactory.nl>".
//                   The domain must be verified in Resend. Until then the
//                   default onboarding@resend.dev only delivers to the e-mail
//                   address of the Resend account itself.
// - CONTACT_TO      recipient (default info@metafactory.nl)
//
// Without RESEND_API_KEY in development, the e-mail is printed in the
// terminal instead of sent, so the form can still be tested locally.
//
// This function can be called by anyone (it's a public form), so every field
// is checked and limited here on the server.

export type RequestKind = 'gesprek' | 'demo'

export type SendRequestResult = { ok: true } | { ok: false; error: string }

const MAX_LENGTH: Record<string, number> = {
  name: 120,
  email: 200,
  organisation: 160,
  topic: 120,
  date: 10,
  message: 4000,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

// Values used in the subject line must not contain line breaks
function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, ' ')
}

function formatDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return ''
  return new Intl.DateTimeFormat('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Amsterdam',
  }).format(new Date(`${value}T12:00:00Z`))
}

export async function sendRequest(kind: RequestKind, input: Record<string, unknown>): Promise<SendRequestResult> {
  if (kind !== 'gesprek' && kind !== 'demo') return { ok: false, error: 'invalid' }

  // Hidden "website" field: people never fill it in, simple spam bots do.
  // Pretend it worked so the bot doesn't retry.
  if (clean(input.website, 200)) return { ok: true }

  const field = (key: keyof typeof MAX_LENGTH) => clean(input[key], MAX_LENGTH[key])
  const name = oneLine(field('name'))
  const email = oneLine(field('email'))
  const organisation = oneLine(field('organisation'))
  const topic = oneLine(field('topic'))
  const date = formatDate(field('date'))
  const message = field('message')

  if (!name || !organisation || !EMAIL_PATTERN.test(email)) return { ok: false, error: 'invalid' }

  const subject =
    kind === 'demo' ? `Demo-aanvraag OpenJCockpit – ${organisation}` : `Gesprek aanvragen – ${organisation}`
  const text = [
    kind === 'demo' ? 'Nieuwe demo-aanvraag via de website.' : 'Nieuwe gespreksaanvraag via de website.',
    '',
    `Naam: ${name}`,
    `E-mail: ${email}`,
    `Organisatie: ${organisation}`,
    topic ? `${kind === 'demo' ? 'Interesse' : 'Onderwerp'}: ${topic}` : null,
    date ? `Voorkeursdatum: ${date}` : null,
    message ? `\nBericht:\n${message}` : null,
    '',
    'Beantwoord deze e-mail om direct te reageren.',
  ]
    .filter((line) => line !== null)
    .join('\n')

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.info(`[send-request] RESEND_API_KEY not set, not sending:\n${subject}\n\n${text}`)
      return { ok: true }
    }
    console.error('[send-request] RESEND_API_KEY is not set')
    return { ok: false, error: 'not-configured' }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'MetaFactory website <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || 'info@metafactory.nl'],
        // "Reply" in the mail program answers the visitor directly
        reply_to: email,
        subject,
        text,
      }),
    })
    if (!response.ok) {
      console.error('[send-request] Resend error', response.status, await response.text())
      return { ok: false, error: 'send-failed' }
    }
    return { ok: true }
  } catch (error) {
    console.error('[send-request] Resend request failed', error)
    return { ok: false, error: 'send-failed' }
  }
}

'use server'

// Sends the website forms ("Plan een gesprek", "Plan een demo") as an e-mail
// through MetaFactory's own Microsoft 365, using the Microsoft Graph API.
// The visitor's own e-mail program is never opened.
//
// Environment variables (in .env.local and in Vercel; never in the code):
// - MS_TENANT_ID      Directory (tenant) ID of MetaFactory's Microsoft 365
// - MS_CLIENT_ID      Application (client) ID of the app registration
// - MS_CLIENT_SECRET  Client secret of that app registration
// - MAIL_SENDER       Mailbox the e-mail is sent from, e.g. website@metafactory.nl
// - CONTACT_TO        Optional: overrides the "Plan een gesprek" recipient from Sanity (Forms)
// - DEMO_TO           Optional: overrides the "Plan een demo" recipient from Sanity (Forms)
//
// One-time setup by the Microsoft 365 admin: an App registration in Microsoft
// Entra with the application permission Mail.Send (admin consent), limited to
// the MAIL_SENDER mailbox (Exchange "RBAC for Applications" or an application
// access policy), plus a client secret.
//
// Without these variables in development, the e-mail is printed in the
// terminal instead of sent, so the form can still be tested locally.
//
// Anyone can call this function (it's a public form), so every field is
// checked and limited here on the server.

import { getForms } from '@/sanity/lib/data'

export type RequestKind = 'gesprek' | 'demo'

export type SendRequestResult = { ok: true } | { ok: false; error: string }

const MAX_LENGTH = {
  name: 120,
  email: 200,
  organisation: 160,
  topic: 120,
  date: 10,
  message: 4000,
  website: 200,
} as const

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

// ── Microsoft Graph ─────────────────────────────────────────────────────

// Access token, reused until shortly before it expires (about an hour)
let cachedToken: { value: string; expiresAt: number } | null = null

async function getAccessToken(tenantId: string, clientId: string, clientSecret: string) {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value

  const response = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      scope: 'https://graph.microsoft.com/.default',
      grant_type: 'client_credentials',
    }),
  })
  if (!response.ok) throw new Error(`token request failed: ${response.status} ${await response.text()}`)

  const data = (await response.json()) as { access_token: string; expires_in: number }
  cachedToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 }
  return data.access_token
}

async function sendViaGraph(mail: { to: string; subject: string; text: string; replyTo: { name: string; address: string } }) {
  const { MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET, MAIL_SENDER } = process.env
  if (!MS_TENANT_ID || !MS_CLIENT_ID || !MS_CLIENT_SECRET || !MAIL_SENDER) return 'not-configured' as const

  const token = await getAccessToken(MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET)
  const response = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(MAIL_SENDER)}/sendMail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: {
        subject: mail.subject,
        body: { contentType: 'Text', content: mail.text },
        toRecipients: [{ emailAddress: { address: mail.to } }],
        // "Reply" in Outlook answers the visitor directly
        replyTo: [{ emailAddress: mail.replyTo }],
      },
      saveToSentItems: false,
    }),
  })
  // Graph answers 202 Accepted when the e-mail is queued for sending
  if (!response.ok) throw new Error(`sendMail failed: ${response.status} ${await response.text()}`)
  return 'sent' as const
}

// ── Recipients ──────────────────────────────────────────────────────────

// Set per form in the Studio (Forms → "Requests are sent to"). The
// environment variables CONTACT_TO / DEMO_TO still win, e.g. for testing.
async function recipientFor(kind: RequestKind) {
  const forms = await getForms()
  return kind === 'demo'
    ? process.env.DEMO_TO || forms?.demoRecipient || null
    : process.env.CONTACT_TO || forms?.gesprekRecipient || null
}

// ── The server function the forms call ──────────────────────────────────

export async function sendRequest(kind: RequestKind, input: Record<string, unknown>): Promise<SendRequestResult> {
  if (kind !== 'gesprek' && kind !== 'demo') return { ok: false, error: 'invalid' }

  // Hidden "website" field: people never fill it in, simple spam bots do.
  // Pretend it worked so the bot doesn't retry.
  if (clean(input.website, MAX_LENGTH.website)) return { ok: true }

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

  try {
    const to = await recipientFor(kind)
    if (!to) {
      console.error(`[send-request] no recipient for "${kind}" (Sanity → Forms → Requests are sent to)`)
      return { ok: false, error: 'not-configured' }
    }
    const result = await sendViaGraph({ to, subject, text, replyTo: { name, address: email } })
    if (result === 'not-configured') {
      if (process.env.NODE_ENV !== 'production') {
        console.info(`[send-request] Microsoft 365 not configured, not sending (to ${to}):\n${subject}\n\n${text}`)
        return { ok: true }
      }
      console.error('[send-request] MS_TENANT_ID / MS_CLIENT_ID / MS_CLIENT_SECRET / MAIL_SENDER missing')
      return { ok: false, error: 'not-configured' }
    }
    return { ok: true }
  } catch (error) {
    console.error('[send-request]', error)
    return { ok: false, error: 'send-failed' }
  }
}

// Sanity connection settings. These values are public (they end up in the
// browser anyway), so they have defaults: the site builds even when the
// hosting platform has no environment variables set. An environment variable
// always wins, e.g. NEXT_PUBLIC_SANITY_DATASET=acceptance for the acceptance
// environment (see README → Deployment: DTAP). Empty values count as unset.

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-11-19'

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'qxwvrvib'

// tel: link for a Dutch phone number as typed in the Studio, e.g.
// "020 78 70 393" → "tel:+31207870393", "06-53314001" → "tel:+31653314001".
// Numbers already starting with + keep their country code.
export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, '')
  if (digits.startsWith('+')) return `tel:${digits}`
  return `tel:+31${digits.replace(/^0/, '')}`
}

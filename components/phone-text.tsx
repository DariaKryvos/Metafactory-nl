import { telHref } from './phone'

// Plain text from the Studio, with Dutch phone numbers (e.g. 06-53314001,
// 020 78 70 393) turned into tap-to-call links. Works in server and client
// components.
const PHONE_PATTERN = /(\b0\d[\d -]{7,11}\d\b)/g

export function TextWithPhoneLinks({ text }: { text: string }) {
  return (
    <>
      {text.split(PHONE_PATTERN).map((part, index) =>
        index % 2 === 1 ? (
          <a key={index} href={telHref(part)} className="underline decoration-accent underline-offset-4">
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  )
}

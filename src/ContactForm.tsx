import { useEffect, useRef, useState } from 'react'

// Both are public. The Turnstile secret key belongs in Formspree's form settings, never here.
const FORMSPREE_ID = 'mjyrpjar'
const TURNSTILE_KEY = '0x4AAAAAAG-h9X2dgTDoCaWF' // site key

type Turnstile = { render: (el: HTMLElement, options: Record<string, string>) => string; reset: (id: string) => void; remove: (id: string) => void }
declare global { interface Window { turnstile?: Turnstile } }

let script: Promise<void> | undefined
const loadTurnstile = () => script ??= new Promise<void>((resolve, reject) => {
  const s = document.createElement('script')
  s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  s.onload = () => resolve()
  s.onerror = () => { script = undefined; s.remove(); reject() } // cleared so the next focus retries
  document.head.append(s)
})

// Keeps password managers' icons and menus off the fields: Bitwarden, 1Password, LastPass, Dashlane
const noVault = { 'data-bwignore': 'true', 'data-1p-ignore': 'true', 'data-lpignore': 'true', 'data-form-type': 'other' }

const messages = {
  idle: '',
  checking: 'Still checking you’re human. Try again in a moment.',
  sending: 'Sending…',
  sent: 'Thanks, your message is on its way.',
  error: 'That didn’t send. Please try again, or use the email icon above.',
}

export default function ContactForm() {
  const [status, setStatus] = useState<keyof typeof messages>('idle')
  const box = useRef<HTMLDivElement>(null)
  const widget = useRef<string>(undefined)

  // Runs on first focus, so visitors who never touch the form load nothing from Cloudflare.
  const startCheck = () => loadTurnstile().then(() => {
    if (!box.current || widget.current) return
    widget.current = window.turnstile?.render(box.current, {
      sitekey: TURNSTILE_KEY, size: 'flexible', appearance: 'interaction-only', theme: document.documentElement.dataset.theme!,
    })
  }, () => setStatus('error'))

  useEffect(() => () => {
    if (widget.current) window.turnstile?.remove(widget.current)
    widget.current = undefined
  }, [])

  const submit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (!data.get('cf-turnstile-response')) { // Turnstile adds this field once the check passes
      setStatus('checking')
      startCheck()
      return
    }
    setStatus('sending')
    const ok = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then((r) => r.ok, () => false)
    if (ok) form.reset() // a failed send keeps what they typed
    if (widget.current) window.turnstile?.reset(widget.current) // each token works once
    setStatus(ok ? 'sent' : 'error')
  }

  return (
    <form className="contact-form" data-reveal data-flash="off" style={{ '--i': 3 } as React.CSSProperties} onFocus={startCheck} onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required {...noVault} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required {...noVault} /></label>
      <label>Message<textarea name="message" rows={1} required {...noVault} /></label>
      <button disabled={status === 'sending'}>Send</button>
      <div className="form-check" ref={box} />
      <div className="form-status" role="status">{messages[status]}</div>
    </form>
  )
}

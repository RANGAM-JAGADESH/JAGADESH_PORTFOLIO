import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { lenis } from '../lib/motion'
import { LIMITS, messagesReady, sendMessage } from '../lib/messages'
import { profile } from '../data'

const empty = { name: '', email: '', company: '', message: '', website: '' }

/** "Leave a message" dialog: saves to Supabase so recruiters can write to me any time. */
export default function MessageDialog({ open, onClose }) {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [error, setError] = useState('')
  const first = useRef(null)

  // lock page scroll while open, close on Esc, focus the first field
  useEffect(() => {
    if (!open) return
    lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    addEventListener('keydown', onKey)
    const t = setTimeout(() => first.current?.focus(), 60)
    return () => {
      removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      lenis?.start()
      clearTimeout(t)
    }
  }, [open, onClose])

  // closed: forget the "sent" screen and any error, keep who they are for next time
  useEffect(() => {
    if (open) return
    setStatus('idle')
    setError('')
    setForm((f) => ({ ...f, message: '', website: '' }))
  }, [open])

  if (!open) return null

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setError('')
    setStatus('sending')
    try {
      await sendMessage(form)
      setStatus('sent')
    } catch (err) {
      setError(err.message)
      setStatus('idle')
    }
  }
  const again = () => { setForm((f) => ({ ...empty, name: f.name, email: f.email, company: f.company })); setStatus('idle') }

  return createPortal(
    <div className="msg-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }} data-lenis-prevent>
      <div className="msg-panel" role="dialog" aria-modal="true" aria-labelledby="msg-title">
        <button className="msg-close" onClick={onClose} aria-label="Close">×</button>

        {status === 'sent' ? (
          <div className="msg-done">
            <span className="msg-check" aria-hidden="true">✓</span>
            <h3 id="msg-title">Thank you, {form.name.trim().split(' ')[0]}!</h3>
            <p>Your message is saved. I’ll reply to <b>{form.email.trim()}</b> as soon as I can.</p>
            <div className="msg-actions">
              <button type="button" className="btn btn-coral" onClick={onClose}>Close</button>
              <button type="button" className="msg-link" onClick={again}>Send another message</button>
            </div>
          </div>
        ) : !messagesReady ? (
          <div className="msg-done">
            <h3 id="msg-title">Messages are almost ready</h3>
            <p>This form is not switched on yet. You can reach me by email in the meantime.</p>
            <div className="msg-actions">
              <a className="btn btn-coral" href={`mailto:${profile.email}`}>Email me</a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h3 id="msg-title">Leave a message</h3>
            <p className="msg-sub">Recruiters and hiring teams, say hello. I read every message and reply by email.</p>

            <label className="msg-field"><span>Your name</span>
              <input ref={first} value={form.name} onChange={set('name')} maxLength={LIMITS.name} autoComplete="name" required />
            </label>
            <label className="msg-field"><span>Your email</span>
              <input type="email" value={form.email} onChange={set('email')} maxLength={LIMITS.email} autoComplete="email" inputMode="email" required />
            </label>
            <label className="msg-field"><span>Company or role <i>(optional)</i></span>
              <input value={form.company} onChange={set('company')} maxLength={LIMITS.company} autoComplete="organization" />
            </label>
            <label className="msg-field"><span>Message</span>
              <textarea rows={5} value={form.message} onChange={set('message')} maxLength={LIMITS.message} required />
              <small>{form.message.length} / {LIMITS.message}</small>
            </label>
            {/* honeypot: real people never see or fill this */}
            <input className="msg-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set('website')} name="website" />

            {error && <p className="msg-error" role="alert">{error}</p>}
            <button className="btn btn-coral msg-send" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  )
}

/* Saves recruiter messages to Supabase (table: recruiter_messages).
   Uses plain fetch against Supabase's REST API, so no extra package is needed.
   The publishable key is meant to live in a website: the database rules in
   supabase/schema.sql only let visitors ADD messages, never read them. */

const URL = (import.meta.env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '')
const KEY = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '').trim()

export const messagesReady = Boolean(URL && KEY)

export const LIMITS = { name: 120, email: 254, company: 120, message: 2000 }
const COOLDOWN_MS = 30_000
const CONV_KEY = 'portfolio.conversation'
const LAST_KEY = 'portfolio.lastSent'

const store = {
  get(k) { try { return localStorage.getItem(k) } catch { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch { /* private mode: fine */ } },
}

/** One id per visitor+browser, so follow-up messages are grouped as one conversation. */
function conversationId() {
  let id = store.get(CONV_KEY)
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      return (c === 'x' ? r : (r & 3) | 8).toString(16)
    })
    store.set(CONV_KEY, id)
  }
  return id
}

export function validate({ name, email, message }) {
  if (!name.trim()) return 'Please tell me your name.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return 'Please enter a valid email so I can reply.'
  if (!message.trim()) return 'Please write a message.'
  return ''
}

/** Throws an Error with a friendly message when something goes wrong. */
export async function sendMessage({ name, email, company, message, website }) {
  if (website) return // hidden field filled in: a bot, pretend it worked
  const problem = validate({ name, email, message })
  if (problem) throw new Error(problem)
  if (!messagesReady) throw new Error('Messages are not switched on yet. Please email me instead.')

  const last = Number(store.get(LAST_KEY) || 0)
  if (Date.now() - last < COOLDOWN_MS) throw new Error('Please wait a few seconds before sending another message.')

  const headers = { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }
  if (KEY.startsWith('eyJ')) headers.Authorization = `Bearer ${KEY}` // legacy anon keys are JWTs

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 15_000)
  let res
  try {
    res = await fetch(`${URL}/rest/v1/recruiter_messages`, {
      method: 'POST',
      headers,
      signal: ctrl.signal,
      body: JSON.stringify({
        conversation_id: conversationId(),
        name: name.trim().slice(0, LIMITS.name),
        email: email.trim().slice(0, LIMITS.email),
        company: company.trim() ? company.trim().slice(0, LIMITS.company) : null,
        message: message.trim().slice(0, LIMITS.message),
      }),
    })
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.')
  } finally {
    clearTimeout(timer)
  }

  if (!res.ok) {
    if (res.status === 400) throw new Error('Something in the form looks off. Please check your details.')
    throw new Error('Sorry, the message could not be saved. Please try again or email me.')
  }
  store.set(LAST_KEY, String(Date.now()))
}

import { useRef, useState } from 'react'
import { rsvpDeadline } from '../invitation.js'

const receipt = 'akii_rsvp_submitted=1'
const codeKey = 'akii-rsvp-code'

function hasReceipt() {
  return document.cookie.split(';').some(cookie => cookie.trim() === receipt)
}

function getResponseCode() {
  const newCode = window.crypto.randomUUID()
  try {
    const savedCode = window.localStorage.getItem(codeKey)
    if (savedCode) return savedCode
    window.localStorage.setItem(codeKey, newCode)
  } catch {
    // Keep the code in memory if browser storage is unavailable.
  }
  return newCode
}

export default function Rsvp() {
  const responseCode = useRef('')
  const submitting = useRef(false)
  const [status, setStatus] = useState(() => hasReceipt() ? 'saved' : 'idle')
  const [attending, setAttending] = useState('')

  async function submit(event) {
    event.preventDefault()
    if (submitting.current || status === 'saved' || status === 'duplicate') return
    if (hasReceipt()) {
      setStatus('saved')
      return
    }

    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name')).trim()
    const contact = String(fields.get('contact')).trim()
    if (!name || !contact) {
      setStatus('invalid')
      return
    }

    submitting.current = true
    setStatus('sending')
    try {
      responseCode.current ||= getResponseCode()
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: responseCode.current, name, attending, contact }),
        signal: AbortSignal.timeout(20000),
      })

      if (response.status === 503 || response.status === 404) {
        setStatus('unavailable')
      } else if (response.status === 409) {
        setStatus('duplicate')
      } else if (response.ok && (await response.json()).ok === true) {
        setStatus('saved')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  if (status === 'saved' || status === 'duplicate') {
    return (
      <p className="rsvp-status" role="status">
        {status === 'saved' ? 'Thank you! Your RSVP has been received.' : 'An RSVP has already been received. Please contact your host to make changes.'}
      </p>
    )
  }

  return (
    <>
      <form className="rsvp-form" onSubmit={submit}>
        <fieldset disabled={status === 'sending'}>
          <legend>Will you be joining us?</legend>
          <label className={`rsvp-choice ${attending === 'yes' ? 'selected' : ''}`}>
            <input type="radio" name="attending" value="yes" required checked={attending === 'yes'} onChange={() => setAttending('yes')} />
            Accepts with Pleasure
          </label>
          <label className={`rsvp-choice ${attending === 'no' ? 'selected' : ''}`}>
            <input type="radio" name="attending" value="no" required checked={attending === 'no'} onChange={() => setAttending('no')} />
            Declining with Regret
          </label>
          {attending && (
            <div className="rsvp-contact">
              <label>Full name<input name="name" autoComplete="name" maxLength={120} required /></label>
              <label>Phone or email<input name="contact" maxLength={160} required /></label>
              <button type="submit" className="action">
                {status === 'sending' ? 'Sending…' : 'Send RSVP'}
              </button>
            </div>
          )}
        </fieldset>
        <p className="rsvp-status" role="status">
          {status === 'unavailable' && 'Online RSVPs are currently unavailable. Please reply directly to your host.'}
          {status === 'invalid' && 'Please enter your name and contact details.'}
          {status === 'error' && 'We couldn’t send your RSVP. Please try again.'}
        </p>
      </form>
      <p className="rsvp-deadline">Please RSVP by <time dateTime={rsvpDeadline}>December 7, 2026</time>.</p>
    </>
  )
}

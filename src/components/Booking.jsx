import { useState } from 'react'
import SectionHeading from './SectionHeading'
import Modal from './Modal'

const initialForm = { name: '', phone: '', date: '', time: '', guests: '2', comment: '' }

const timeSlots = ['12:00', '13:00', '14:00', '18:00', '19:00', '20:00', '21:00']

const todayISO = () => new Date().toISOString().split('T')[0]

// Returns an object { fieldName: errorMessage } — empty object means the form is valid
function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^\+?[\d\s()-]{7,}$/.test(form.phone.trim())) errors.phone = 'Please enter a valid phone number.'
  if (!form.date) errors.date = 'Please choose a date.'
  else if (form.date < todayISO()) errors.date = 'The date cannot be in the past.'
  if (!form.time) errors.time = 'Please choose a time.'
  const guests = Number(form.guests)
  if (!Number.isInteger(guests) || guests < 1 || guests > 12) errors.guests = 'From 1 to 12 guests.'
  return errors
}

export default function Booking() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success
  const [booked, setBooked] = useState(null)

  const handleChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value }
    setForm(next)
    if (touched[e.target.name]) setErrors(validate(next))
  }

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
    setErrors(validate(form))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setTouched(Object.fromEntries(Object.keys(initialForm).map((k) => [k, true])))
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    // Simulated API request — replace with fetch('/api/bookings', { method: 'POST', ... })
    await new Promise((resolve) => setTimeout(resolve, 900))
    setBooked(form)
    setStatus('success')
    setForm(initialForm)
    setTouched({})
  }

  const showError = (name) => touched[name] && errors[name]

  const inputClass = (name) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-stone-900 outline-none transition focus:ring-4 dark:bg-stone-800 dark:text-white ${
      showError(name)
        ? 'border-rose-500 focus:ring-rose-500/20'
        : 'border-stone-300 focus:border-gold-500 focus:ring-gold-500/20 dark:border-stone-700'
    }`

  return (
    <section id="booking" className="relative bg-stone-950 py-24 text-white">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading
          light
          eyebrow="Reservations"
          title="Book your table"
          text="We confirm every booking by phone within 30 minutes."
        />

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-5 rounded-3xl bg-white p-6 text-stone-800 shadow-2xl sm:grid-cols-2 sm:p-10 dark:bg-stone-900 dark:text-stone-200"
        >
          <Field label="Name" error={showError('name')}>
            <input name="name" value={form.name} onChange={handleChange} onBlur={handleBlur}
              autoComplete="name" className={inputClass('name')} placeholder="John Smith" />
          </Field>

          <Field label="Phone" error={showError('phone')}>
            <input name="phone" type="tel" value={form.phone} onChange={handleChange} onBlur={handleBlur}
              autoComplete="tel" className={inputClass('phone')} placeholder="+1 555 123 4567" />
          </Field>

          <Field label="Date" error={showError('date')}>
            <input name="date" type="date" min={todayISO()} value={form.date} onChange={handleChange}
              onBlur={handleBlur} className={inputClass('date')} />
          </Field>

          <Field label="Time" error={showError('time')}>
            <select name="time" value={form.time} onChange={handleChange} onBlur={handleBlur} className={inputClass('time')}>
              <option value="">Choose a time</option>
              {timeSlots.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>

          <Field label="Guests" error={showError('guests')}>
            <input name="guests" type="number" min="1" max="12" value={form.guests} onChange={handleChange}
              onBlur={handleBlur} className={inputClass('guests')} />
          </Field>

          <Field label="Comment (optional)">
            <input name="comment" value={form.comment} onChange={handleChange}
              className={inputClass('comment')} placeholder="Birthday, allergies…" />
          </Field>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="rounded-full bg-gold-500 px-8 py-4 font-bold text-stone-900 transition hover:bg-gold-400 disabled:cursor-wait disabled:opacity-60 sm:col-span-2"
          >
            {status === 'sending' ? 'Sending…' : 'Reserve a table'}
          </button>
        </form>
      </div>

      <Modal open={status === 'success'} onClose={() => setStatus('idle')}>
        <p className="text-5xl">🫒</p>
        <h3 className="mt-4 font-serif text-3xl text-stone-900 dark:text-white">Thank you, {booked?.name}!</h3>
        <p className="mt-3 text-stone-600 dark:text-stone-400">
          Your table for <b>{booked?.guests}</b> on <b>{booked?.date}</b> at <b>{booked?.time}</b> is requested.
          We will call you shortly to confirm.
        </p>
      </Modal>
    </section>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="grid gap-2 text-sm font-bold">
      {label}
      {children}
      <span className="min-h-4 text-xs font-medium text-rose-500" aria-live="polite">
        {error || ''}
      </span>
    </label>
  )
}

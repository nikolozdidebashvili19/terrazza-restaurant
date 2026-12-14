'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { AlertCircle, Check, Info, Mail, Phone } from 'lucide-react'
import { business, images } from '@/lib/content'
import { isGeorgianPhone, isPastDate, todayISO } from '@/lib/validation'

const empty = { name: '', phone: '', guests: '2', date: '', time: '', notes: '' }

// Kitchen takes the last order 1.5h before closing.
function slotsFor(iso) {
  if (!iso) return []
  const d = new Date(`${iso}T12:00:00`).getDay()
  const lastHour = d === 5 || d === 6 ? 22 : d === 0 ? 20 : 21
  const out = []
  for (let h = 12; h <= lastHour; h++) {
    out.push(`${h}:00`)
    if (h < lastHour || d === 5 || d === 6) out.push(`${h}:30`)
  }
  if (iso === todayISO()) {
    const now = new Date()
    const m = now.getHours() * 60 + now.getMinutes() + 30
    return out.filter((t) => Number(t.split(':')[0]) * 60 + Number(t.split(':')[1]) >= m)
  }
  return out
}

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'მიუთითეთ სახელი და გვარი.'
  if (!v.phone.trim()) e.phone = 'ტელეფონის ნომერი სავალდებულოა.'
  else if (!isGeorgianPhone(v.phone)) e.phone = 'მიუთითეთ ქართული მობილურის ნომერი, მაგ.: 568 12 34 56.'
  if (!v.guests) e.guests = 'აირჩიეთ სტუმრების რაოდენობა.'
  if (!v.date) e.date = 'აირჩიეთ თარიღი.'
  else if (isPastDate(v.date)) e.date = 'წარსული თარიღის არჩევა შეუძლებელია.'
  if (!v.time) e.time = 'აირჩიეთ დრო.'
  if (v.notes.length > 500) e.notes = 'მაქსიმუმ 500 სიმბოლო.'
  return e
}

const field = 'w-full border-0 border-b border-cream/25 bg-transparent px-0 py-3 text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none focus:ring-0 [&>option]:text-bark'

export default function Reservation() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [tried, setTried] = useState(false)
  const [done, setDone] = useState(null)
  const [minDate, setMinDate] = useState(undefined)

  useEffect(() => setMinDate(todayISO()), [])

  const slots = useMemo(() => slotsFor(v.date), [v.date])

  const set = (k) => (e) => {
    const next = { ...v, [k]: e.target.value }
    if (k === 'date') next.time = ''
    setV(next)
    if (tried) setErrors(validate(next))
  }

  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setDone(null)
      document.getElementById(`r-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setDone({ ...v })
  }

  const mailto = done
    ? `mailto:${business.email}?subject=${encodeURIComponent(`მაგიდის ჯავშანი — ${done.date}, ${done.time}`)}&body=${encodeURIComponent(
        `სახელი: ${done.name}\nტელეფონი: ${done.phone}\nსტუმრები: ${done.guests}\nთარიღი: ${done.date}\nდრო: ${done.time}\nსურვილები: ${done.notes || '—'}`
      )}`
    : '#'

  return (
    <section id="reserve" className="relative isolate overflow-hidden bg-wine text-cream">
      <Image src={images.reservation} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-[0.1]" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32">
        <div className="lg:col-span-4">
          <p className="kicker text-gold">ჯავშანი</p>
          <h2 className="headline mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">დაჯავშნე მაგიდა</h2>
          <p className="mt-6 leading-relaxed text-cream/75">
            8-ზე მეტი სტუმრის, კერძო ღონისძიების ან ტერასის სრულად დაჯავშნისთვის დაგვირეკეთ — ინდივიდუალურ მენიუს ერთად შევარჩევთ.
          </p>
          <a href={business.phoneHref} className="price mt-6 inline-block text-[1.4rem] text-gold hover:underline">{business.phone}</a>

          <p className="mt-10 flex gap-3 border-l border-gold/60 pl-4 text-[0.85rem] leading-relaxed text-cream/70">
            <Info size={17} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
            სადემონსტრაციო ფორმა: მონაცემები მოწმდება, მაგრამ ჯავშანი ავტომატურად არ იქმნება და ინფორმაცია არსად იგზავნება.
          </p>
        </div>

        <form noValidate onSubmit={submit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          <Field id="r-name" label="სახელი და გვარი" error={errors.name}>
            <input id="r-name" autoComplete="name" value={v.name} onChange={set('name')} placeholder="თქვენი სახელი" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'r-name-err' : undefined} />
          </Field>
          <Field id="r-phone" label="ტელეფონი" error={errors.phone}>
            <input id="r-phone" type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} placeholder="+995 5__ __ __ __" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'r-phone-err' : undefined} />
          </Field>
          <Field id="r-guests" label="სტუმრების რაოდენობა" error={errors.guests}>
            <select id="r-guests" value={v.guests} onChange={set('guests')} className={field} aria-invalid={!!errors.guests}>
              {Array.from({ length: 8 }, (_, i) => String(i + 1)).map((n) => (
                <option key={n} value={n}>{n} სტუმარი</option>
              ))}
            </select>
          </Field>
          <Field id="r-date" label="თარიღი" error={errors.date}>
            <input id="r-date" type="date" min={minDate} value={v.date} onChange={set('date')} className={field} aria-invalid={!!errors.date} aria-describedby={errors.date ? 'r-date-err' : undefined} />
          </Field>
          <Field id="r-time" label="დრო" error={errors.time}>
            <select id="r-time" value={v.time} onChange={set('time')} disabled={!v.date || !slots.length} className={`${field} disabled:opacity-50`} aria-invalid={!!errors.time} aria-describedby={errors.time ? 'r-time-err' : undefined}>
              <option value="">{!v.date ? 'ჯერ აირჩიეთ თარიღი' : slots.length ? 'აირჩიეთ დრო' : 'დღეს თავისუფალი დრო აღარ არის'}</option>
              {slots.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <div className="hidden sm:block" />
          <Field id="r-notes" label="დამატებითი მოთხოვნები" error={errors.notes} className="sm:col-span-2">
            <textarea id="r-notes" rows={3} value={v.notes} onChange={set('notes')} placeholder="ტერასა, ბავშვის სავარძელი, ალერგია, დაბადების დღე…" className={`${field} resize-none`} aria-invalid={!!errors.notes} aria-describedby={errors.notes ? 'r-notes-err' : undefined} />
          </Field>

          <div className="sm:col-span-2">
            {Object.keys(errors).length > 0 && (
              <p role="alert" className="mb-5 flex items-center gap-2 text-[0.9rem] text-[#f0b9a8]">
                <AlertCircle size={17} aria-hidden="true" /> გთხოვთ, შეასწოროთ მონიშნული ველები.
              </p>
            )}
            <button type="submit" className="w-full bg-cream px-10 py-4 text-[0.95rem] text-bark transition-colors hover:bg-gold sm:w-auto">
              დაჯავშნე მაგიდა
            </button>
          </div>

          {done && (
            <div role="status" className="border border-gold/50 bg-wine-900/70 p-6 sm:col-span-2">
              <p className="flex items-center gap-2 font-serif text-[1.2rem]"><Check size={19} className="text-gold" aria-hidden="true" /> მონაცემები სწორია</p>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-cream/75">
                {done.name}, {done.guests} სტუმარი — {done.date}, {done.time}. მაგიდა <strong className="font-medium text-cream">ჯერ არ არის დაჯავშნილი</strong>:
                საიტი სადემონსტრაციოა და მოთხოვნას არ ინახავს. დასადასტურებლად გამოგვიგზავნეთ ელფოსტა ან დაგვირეკეთ.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href={mailto} className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-bark hover:bg-cream"><Mail size={16} /> გაგზავნა ელფოსტით</a>
                <a href={business.phoneHref} className="inline-flex items-center justify-center gap-2 border border-cream/40 px-5 py-3 hover:border-gold"><Phone size={16} /> დარეკვა</a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

function Field({ id, label, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="kicker block text-[0.62rem] text-gold">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-2 text-[0.82rem] text-[#f0b9a8]">{error}</p>}
    </div>
  )
}

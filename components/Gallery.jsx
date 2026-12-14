'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '@/lib/content'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)

  const open = (i, e) => {
    lastFocus.current = e.currentTarget
    setIndex(i)
  }
  const close = useCallback(() => {
    setIndex(null)
    lastFocus.current?.focus()
  }, [])
  const step = useCallback((d) => setIndex((i) => (i + d + gallery.length) % gallery.length), [])

  useEffect(() => {
    if (index === null) return
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, close, step])

  return (
    <section id="gallery" className="bg-bark text-cream">
      <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker text-gold">გალერეა</p>
            <h2 className="headline mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">საღამოები TERRAZZA-ში</h2>
          </div>
          <p className="max-w-sm text-[0.92rem] text-cream/60">დარბაზი, ტერასა, სამზარეულო და პატარა დეტალები. დააჭირე ფოტოს სრულ ეკრანზე სანახავად.</p>
        </div>

        <ul className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4">
          {gallery.map((g, i) => (
            <li key={g.src} className={g.span}>
              <button type="button" onClick={(e) => open(i, e)} className="group relative block h-full w-full overflow-hidden bg-wine-900" aria-label={`გადიდება: ${g.alt}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 40vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.04] group-hover:opacity-85" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {index !== null && (
        <div role="dialog" aria-modal="true" aria-label="ფოტოს დათვალიერება" className="fixed inset-0 z-[60] flex flex-col bg-bark/97" onClick={close}>
          <div className="flex items-center justify-between px-5 py-4 text-[0.85rem] text-cream/70">
            <span className="price">{String(index + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span>
            <button ref={closeRef} type="button" onClick={close} className="flex h-11 w-11 items-center justify-center text-cream" aria-label="დახურვა"><X strokeWidth={1.2} /></button>
          </div>
          <div className="relative mx-auto w-full max-w-6xl flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={gallery[index].src} alt={gallery[index].alt} fill sizes="95vw" className="object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4 px-3 py-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} className="flex h-12 w-12 items-center justify-center text-cream hover:text-gold" aria-label="წინა ფოტო"><ChevronLeft strokeWidth={1.2} size={28} /></button>
            <p className="text-center text-[0.85rem] text-cream/70">{gallery[index].alt}</p>
            <button type="button" onClick={() => step(1)} className="flex h-12 w-12 items-center justify-center text-cream hover:text-gold" aria-label="შემდეგი ფოტო"><ChevronRight strokeWidth={1.2} size={28} /></button>
          </div>
        </div>
      )}
    </section>
  )
}

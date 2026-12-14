'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { nav, business } from '@/lib/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const left = nav.slice(0, 3)
  const right = nav.slice(3)

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 text-cream transition-colors duration-500 ${scrolled && !open ? 'bg-bark' : 'bg-transparent'}`}>
        <div className="mx-auto grid h-[4.75rem] max-w-[1500px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12">
          <nav aria-label="მთავარი ნავიგაცია — მარცხენა" className="hidden lg:block">
            <ul className="flex gap-8 text-[0.88rem]">
              {left.map((n) => (
                <li key={n.href}><a href={n.href} className="opacity-80 transition-opacity hover:opacity-100">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="flex h-11 w-11 items-center lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="t-menu"
            aria-label={open ? 'მენიუს დახურვა' : 'მენიუს გახსნა'}
          >
            {open ? <X size={22} strokeWidth={1.2} /> : (
              <span className="flex w-7 flex-col gap-[7px]" aria-hidden="true"><span className="h-px bg-current" /><span className="h-px w-5 bg-current" /></span>
            )}
          </button>

          <a href="#top" className="text-center font-logo text-[1.55rem] tracking-[0.32em] sm:text-[1.8rem]" aria-label="TERRAZZA — მთავარი">
            TERRAZZA
          </a>

          <div className="flex items-center justify-end gap-8">
            <ul className="hidden gap-8 text-[0.88rem] lg:flex">
              {right.map((n) => (
                <li key={n.href}><a href={n.href} className="opacity-80 transition-opacity hover:opacity-100">{n.label}</a></li>
              ))}
            </ul>
            <a href="#reserve" className="hidden border border-gold px-5 py-2.5 text-[0.85rem] text-cream transition-colors hover:bg-gold hover:text-bark sm:inline-block">
              დაჯავშნე მაგიდა
            </a>
          </div>
        </div>
      </header>

      <div id="t-menu" className={`fixed inset-0 z-40 bg-wine text-cream transition-[opacity,visibility] duration-500 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <nav aria-label="მობილური ნავიგაცია" className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="headline py-2 text-[2.3rem]">{n.label}</a>
          ))}
          <a href="#reserve" onClick={() => setOpen(false)} className="mt-8 border border-gold px-8 py-3.5 text-[0.95rem]">დაჯავშნე მაგიდა</a>
          <a href={business.phoneHref} className="mt-4 price text-lg text-gold">{business.phone}</a>
        </nav>
      </div>
    </>
  )
}

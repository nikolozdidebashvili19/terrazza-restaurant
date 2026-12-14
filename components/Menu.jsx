'use client'

import { useState } from 'react'
import Image from 'next/image'
import { menu } from '@/lib/content'

// Each category gets its own palette so switching tabs feels like turning a page of a printed menu.
const themes = {
  light: { section: 'bg-paper text-bark', accent: 'text-wine', muted: 'text-bark/65', rule: 'border-bark/15' },
  wine: { section: 'bg-wine text-cream', accent: 'text-gold', muted: 'text-cream/65', rule: 'border-cream/15' },
  gold: { section: 'bg-[#E9DDC6] text-bark', accent: 'text-wine', muted: 'text-bark/65', rule: 'border-bark/15' },
  dark: { section: 'bg-bark text-cream', accent: 'text-gold', muted: 'text-cream/60', rule: 'border-cream/15' },
}

export default function Menu() {
  const [active, setActive] = useState(menu[0].id)
  const cat = menu.find((c) => c.id === active)
  const t = themes[cat.theme]

  const onKey = (e) => {
    const i = menu.findIndex((c) => c.id === active)
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const next = menu[(i + (e.key === 'ArrowRight' ? 1 : -1) + menu.length) % menu.length]
      setActive(next.id)
      document.getElementById(`tab-${next.id}`)?.focus()
    }
  }

  return (
    <section id="menu" className={`transition-colors duration-700 ${t.section}`}>
      <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="text-center">
          <p className={`kicker ${t.accent}`}>მენიუ</p>
          <h2 className="headline mt-5 text-[clamp(2.3rem,4.6vw,4rem)]">ჩვენი სამზარეულო</h2>
          <p className={`mx-auto mt-4 max-w-lg text-[0.92rem] ${t.muted}`}>
            მენიუ და ფასები ილუსტრაციულია. ალერგიის შემთხვევაში, გთხოვთ, გააფრთხილოთ მიმტანი.
          </p>
        </div>

        <div role="tablist" aria-label="მენიუს კატეგორიები" onKeyDown={onKey} className={`mt-12 flex justify-start gap-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] border-b sm:justify-center ${t.rule}`}>
          {menu.map((c) => (
            <button
              key={c.id}
              id={`tab-${c.id}`}
              role="tab"
              aria-selected={active === c.id}
              aria-controls={`panel-${c.id}`}
              tabIndex={active === c.id ? 0 : -1}
              onClick={() => setActive(c.id)}
              className={`relative shrink-0 px-4 pb-4 pt-2 text-[0.95rem] transition-opacity sm:px-6 ${active === c.id ? 'opacity-100' : 'opacity-55 hover:opacity-90'}`}
            >
              {c.title}
              <span className={`absolute inset-x-4 -bottom-px h-[2px] bg-current transition-transform duration-300 sm:inset-x-6 ${active === c.id ? 'scale-x-100' : 'scale-x-0'}`} />
            </button>
          ))}
        </div>

        <div id={`panel-${cat.id}`} role="tabpanel" aria-labelledby={`tab-${cat.id}`} className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden bg-black/10 sm:aspect-[16/10] lg:col-span-5 lg:aspect-[4/5]">
            {menu.map((c) => (
              <Image
                key={c.id}
                src={c.image}
                alt={c.alt}
                fill
                sizes="(min-width:1024px) 38vw, 100vw"
                className={`object-cover transition-opacity duration-700 ${c.id === active ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className={`kicker ${t.accent}`}>{cat.note}</p>
            <h3 className="headline mt-4 text-[clamp(2rem,3.4vw,3rem)]">{cat.title}</h3>
            <ul className="mt-10 space-y-8">
              {cat.items.map((item) => (
                <li key={item.name}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-[1.2rem] sm:text-[1.3rem]">{item.name}</span>
                    <span className="leader" aria-hidden="true" />
                    <span className={`price shrink-0 text-[1.35rem] ${t.accent}`}>{item.price} ₾</span>
                  </div>
                  <p className={`mt-1.5 text-[0.9rem] ${t.muted}`}>{item.desc}</p>
                </li>
              ))}
            </ul>
            <a href="#reserve" className={`mt-12 inline-block border-b pb-1 text-[0.92rem] ${t.accent} border-current`}>
              დაჯავშნე მაგიდა და დააგემოვნე
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

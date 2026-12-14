'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { reviews } from '@/lib/content'

export default function Reviews() {
  const [i, setI] = useState(0)
  const r = reviews[i]
  const go = (d) => setI((x) => (x + d + reviews.length) % reviews.length)

  return (
    <section id="reviews" className="bg-paper">
      <div className="mx-auto max-w-[1100px] px-5 py-24 text-center sm:px-8 lg:py-32">
        <p className="kicker text-wine">სტუმრების სიტყვები</p>
        <p className="mt-3 text-[0.78rem] text-ash">სადემონსტრაციო შეფასებები — არ წარმოადგენს დადასტურებულ მომხმარებელთა გამოხმაურებას.</p>

        <figure className="mt-12" aria-live="polite">
          <span className="block font-logo text-[5rem] leading-[0.5] text-gold" aria-hidden="true">“</span>
          <blockquote key={i} className="headline mx-auto mt-6 max-w-3xl text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.25] text-wine">
            {r.text}
          </blockquote>
          <figcaption className="mt-8 text-[0.9rem]">
            <span className="font-medium text-bark">{r.name}</span>
            <span className="mx-2 text-gold">·</span>
            <span className="text-ash">{r.occasion}</span>
          </figcaption>
        </figure>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button type="button" onClick={() => go(-1)} aria-label="წინა შეფასება" className="flex h-12 w-12 items-center justify-center border border-wine/25 text-wine hover:bg-wine hover:text-cream">
            <ArrowLeft size={18} strokeWidth={1.4} />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, n) => (
              <button key={n} type="button" onClick={() => setI(n)} aria-label={`შეფასება ${n + 1}`} aria-current={n === i} className={`h-[3px] w-8 transition-colors ${n === i ? 'bg-wine' : 'bg-wine/20 hover:bg-wine/40'}`} />
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label="შემდეგი შეფასება" className="flex h-12 w-12 items-center justify-center border border-wine/25 text-wine hover:bg-wine hover:text-cream">
            <ArrowRight size={18} strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </section>
  )
}

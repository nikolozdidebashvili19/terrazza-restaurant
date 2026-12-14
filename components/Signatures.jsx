import Image from 'next/image'
import { signatures } from '@/lib/content'
import Reveal from './Reveal'

export default function Signatures() {
  return (
    <section id="chef" className="bg-cream">
      <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="kicker text-wine">შეფის არჩევანი</p>
            <h2 className="headline mt-5 text-[clamp(2.3rem,4.6vw,4rem)] text-wine">სამი კერძი, რომლითაც გვიცნობენ</h2>
          </Reveal>
          <Reveal delay={100} className="text-[0.98rem] leading-relaxed text-bark/75 lg:col-span-4 lg:col-start-9 lg:self-end">
            შეფის რჩეულ კერძებს მცირე რაოდენობით ვამზადებთ. საღამოობით ზოგიერთი მათგანი შეიძლება ადრე ამოიწუროს.
          </Reveal>
        </div>

        <div className="mt-16 grid gap-y-14 md:grid-cols-12 md:gap-x-8">
          {signatures.map((s, i) => {
            // first dish runs large; the other two step down and sit lower for a staggered, editorial rhythm
            const layout = ['md:col-span-6', 'md:col-span-3 md:mt-40', 'md:col-span-3 md:mt-16'][i]
            const ratio = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[3/4]'][i]
            return (
              <Reveal as="article" key={s.name} delay={i * 120} className={layout}>
                <div className={`group relative ${ratio} overflow-hidden bg-paper`}>
                  <Image src={s.image} alt={s.alt} fill sizes={i === 0 ? '(min-width:768px) 48vw, 100vw' : '(min-width:768px) 24vw, 100vw'} className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-wine/20 pb-3">
                  <h3 className={`headline text-wine ${i === 0 ? 'text-[2rem]' : 'text-[1.5rem]'}`}>{s.name}</h3>
                  <span className="price shrink-0 text-[1.35rem] text-gold">{s.price} ₾</span>
                </div>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-bark/75">{s.desc}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

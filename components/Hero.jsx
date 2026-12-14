import Image from 'next/image'
import { images, business } from '@/lib/content'

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-bark text-cream">
      <Image
        src={images.hero}
        alt="TERRAZZA-ს დარბაზი საღამოს თბილი განათებით და გაშლილი მაგიდებით"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="hero-in -z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(41,33,29,0.35)_0%,rgba(41,33,29,0.75)_70%),linear-gradient(180deg,rgba(41,33,29,0.6)_0%,transparent_25%,transparent_60%,rgba(41,33,29,0.9)_100%)]" />

      <div className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col items-center justify-center px-5 pb-16 pt-32 text-center sm:px-8">
        <p className="kicker text-gold">რესტორანი · თბილისი</p>
        <h1 className="headline mt-8 max-w-5xl text-[clamp(2.8rem,8vw,7rem)]">
          გემო, რომელიც
          <br />
          მოგონებად იქცევა.
        </h1>
        <span className="mt-8 block h-12 w-px bg-gold/70" aria-hidden="true" />
        <p className="mt-8 max-w-xl text-[1.02rem] leading-relaxed text-cream/80">
          აღმოაჩინე განსაკუთრებული კულინარიული გამოცდილება, სადაც თითოეული კერძი სიყვარულითა და დეტალებისადმი ყურადღებით იქმნება.
        </p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href="#menu" className="bg-cream px-8 py-4 text-[0.92rem] text-bark transition-colors hover:bg-gold">გაეცანი მენიუს</a>
          <a href="#reserve" className="border border-cream/50 px-8 py-4 text-[0.92rem] transition-colors hover:border-gold hover:text-gold">დაჯავშნე მაგიდა</a>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-2 border-t border-cream/15 px-5 py-5 text-[0.8rem] text-cream/65 sm:grid-cols-3 sm:px-8 lg:px-12">
        <span>{business.address}</span>
        <span className="sm:text-center">დღეს ღიაა 12:00-დან</span>
        <a href={business.phoneHref} className="price text-[0.95rem] hover:text-gold sm:text-right">{business.phone}</a>
      </div>
    </section>
  )
}

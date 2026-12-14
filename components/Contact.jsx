import { business, nav } from '@/lib/content'

function Instagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-cream">
        <div className="mx-auto grid max-w-[1500px] lg:grid-cols-2">
          <div className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <p className="kicker text-wine">კონტაქტი</p>
            <h2 className="headline mt-5 text-[clamp(2.3rem,4.6vw,4rem)] text-wine">გელოდებით TERRAZZA-ში</h2>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="kicker text-[0.62rem] text-ash">მისამართი</h3>
                <p className="mt-3 font-serif text-[1.15rem]">{business.address}</p>
                <h3 className="kicker mt-8 text-[0.62rem] text-ash">ტელეფონი</h3>
                <a href={business.phoneHref} className="price mt-3 block text-[1.3rem] text-wine hover:underline">{business.phone}</a>
                <h3 className="kicker mt-8 text-[0.62rem] text-ash">ელფოსტა</h3>
                <a href={`mailto:${business.email}`} className="mt-3 block break-all hover:text-wine">{business.email}</a>
              </div>
              <div>
                <h3 className="kicker text-[0.62rem] text-ash">სამუშაო საათები</h3>
                <dl className="mt-3 space-y-3">
                  {business.hours.map((h) => (
                    <div key={h.days} className="border-b border-wine/15 pb-3">
                      <dt className="text-[0.88rem] text-bark/70">{h.days}</dt>
                      <dd className="price mt-0.5 text-[1.1rem]">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[0.8rem] text-ash">სამზარეულო იკეტება დახურვამდე 1 საათით ადრე.</p>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <a href="#reserve" className="bg-wine px-7 py-4 text-center text-cream hover:bg-wine-900">დაჯავშნე მაგიდა</a>
              <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-wine/30 px-7 py-4 text-wine hover:border-wine" aria-label="TERRAZZA Instagram-ზე (სადემონსტრაციო ბმული)">
                <Instagram width={18} /> Instagram
              </a>
            </div>
          </div>

          <div className="relative min-h-[420px] bg-paper">
            <iframe
              title="TERRAZZA-ს მდებარეობა რუკაზე — თბილისი"
              src="https://www.openstreetmap.org/export/embed.html?bbox=44.7700%2C41.6850%2C44.8200%2C41.7100&layer=mapnik"
              className="absolute inset-0 h-full w-full sepia-[35%]"
              loading="lazy"
            />
            <a href="https://www.openstreetmap.org/search?query=Tbilisi#map=14/41.6975/44.7960" target="_blank" rel="noopener noreferrer" className="absolute bottom-4 right-4 bg-bark px-4 py-2 text-[0.85rem] text-cream hover:bg-wine">
              რუკის გახსნა
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-bark text-cream/60">
        <div className="mx-auto max-w-[1500px] px-5 py-14 text-center sm:px-8 lg:px-12">
          <a href="#top" className="font-logo text-[2.4rem] tracking-[0.32em] text-cream sm:text-[3.2rem]">TERRAZZA</a>
          <nav aria-label="ქვედა ნავიგაცია" className="mt-8">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[0.88rem]">
              {nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-gold">{n.label}</a></li>)}
              <li><a href="#reserve" className="text-gold">დაჯავშნე მაგიდა</a></li>
            </ul>
          </nav>
          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-[0.76rem] sm:flex-row">
            <p>© 2026 TERRAZZA. ყველა უფლება დაცულია.</p>
            <p>სადემონსტრაციო საიტი: მენიუ, ფასები, შეფასებები და საკონტაქტო მონაცემები ილუსტრაციულია.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

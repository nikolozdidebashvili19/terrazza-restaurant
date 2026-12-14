import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Story from '@/components/Story'
import Menu from '@/components/Menu'
import Signatures from '@/components/Signatures'
import Gallery from '@/components/Gallery'
import Reservation from '@/components/Reservation'
import Reviews from '@/components/Reviews'
import Contact from '@/components/Contact'
import { business } from '@/lib/content'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: business.name,
  servesCuisine: ['ევროპული', 'ქართული'],
  telephone: business.phone,
  email: business.email,
  address: { '@type': 'PostalAddress', addressLocality: 'თბილისი', addressCountry: 'GE' },
  openingHours: ['Mo-Th 12:00-23:00', 'Fr-Sa 12:00-24:00', 'Su 12:00-22:00'],
  acceptsReservations: true,
  priceRange: '₾₾₾',
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-gold focus:px-4 focus:py-2 focus:text-bark">
        მთავარ შიგთავსზე გადასვლა
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Story />
        <Menu />
        <Signatures />
        <Gallery />
        <Reservation />
        <Reviews />
      </main>
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}

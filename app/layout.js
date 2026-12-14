import { Bodoni_Moda, Noto_Sans_Georgian, Noto_Serif_Georgian } from 'next/font/google'
import './globals.css'

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
})

const serifKa = Noto_Serif_Georgian({
  subsets: ['georgian', 'latin'],
  axes: ['wdth'],
  variable: '--font-serif-ka',
  display: 'swap',
})

const sansKa = Noto_Sans_Georgian({
  subsets: ['georgian', 'latin'],
  variable: '--font-sans-ka',
  display: 'swap',
})

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

const title = 'TERRAZZA — ევროპული სამზარეულოს რესტორანი თბილისში'
const description =
  'TERRAZZA — თანამედროვე ევროპული რესტორანი თბილისში: შეფის კერძები, ტერასა და თბილი სტუმართმოყვარეობა. გაეცანი მენიუს და დაჯავშნე მაგიდა ონლაინ.'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s — TERRAZZA' },
  description,
  keywords: ['რესტორანი თბილისში', 'ფაინ დაინინგი', 'მაგიდის დაჯავშნა', 'ევროპული სამზარეულო', 'TERRAZZA'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ka_GE',
    siteName: 'TERRAZZA',
    title,
    description,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=1200&h=630&fit=crop&q=75&auto=format',
        width: 1200,
        height: 630,
        alt: 'TERRAZZA-ს დარბაზი საღამოს თბილი განათებით',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport = { themeColor: '#29211D' }

export default function RootLayout({ children }) {
  return (
    <html lang="ka" className={`${bodoni.variable} ${serifKa.variable} ${sansKa.variable}`}>
      <body>{children}</body>
    </html>
  )
}

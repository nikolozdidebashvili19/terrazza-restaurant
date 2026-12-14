import Image from 'next/image'
import Link from 'next/link'

export const metadata = { title: 'გვერდი ვერ მოიძებნა' }

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-[100svh] place-items-center overflow-hidden bg-bark px-5 text-center text-cream">
      <Image src="https://images.unsplash.com/photo-1437418747212-8d9709afab22" alt="სანთლის შუქზე განათებული ჭიქები" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
      <div className="max-w-xl">
        <p className="font-logo text-[1.6rem] tracking-[0.32em]">TERRAZZA</p>
        <p className="font-logo mt-14 text-[clamp(5rem,16vw,9rem)] italic leading-none text-gold">404</p>
        <h1 className="headline mt-6 text-[clamp(2rem,4vw,3rem)]">ეს მაგიდა თავისუფალი არ არის</h1>
        <p className="mt-4 text-cream/70">გვერდი, რომელსაც ეძებთ, ვერ მოიძებნა. დაბრუნდით მთავარზე ან გაეცანით ჩვენს მენიუს.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="bg-cream px-7 py-4 text-bark hover:bg-gold">მთავარ გვერდზე</Link>
          <Link href="/#menu" className="border border-cream/40 px-7 py-4 hover:border-gold hover:text-gold">მენიუ</Link>
        </div>
      </div>
    </main>
  )
}

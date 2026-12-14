import Image from 'next/image'
import { images } from '@/lib/content'
import Reveal from './Reveal'

const pillars = [
  { n: 'I', title: 'ინგრედიენტები', text: 'ბოსტნეულს, ყველსა და ხორცს ვარჩევთ ადგილობრივ მეურნეებთან. მენიუს ნაწილი სეზონთან ერთად იცვლება.' },
  { n: 'II', title: 'სამზარეულო', text: 'ევროპული ტექნიკა და ქართული გემო: ნელი მომზადება, ღია ცეცხლი და ზუსტი, თავშეკავებული გაფორმება.' },
  { n: 'III', title: 'სტუმართმოყვარეობა', text: 'გუნდი, რომელიც გახსოვს — შენს საყვარელ მაგიდას, ალერგიასა და იმ ღვინოს, რომელიც წინა ჯერზე მოგეწონა.' },
]

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-cream">
      <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-6">
            <Reveal className="relative aspect-[4/5] overflow-hidden bg-paper lg:mr-16">
              <Image src={images.story} alt="შეფ-მზარეული სამზარეულოში მწვანილს ჭრის" fill sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={200} className="absolute -bottom-10 right-0 hidden aspect-[3/4] w-[38%] overflow-hidden border-8 border-cream bg-paper sm:block">
              <Image src={images.storySmall} alt="TERRAZZA-ს ტერასა ქალაქის ხედით" fill sizes="20vw" className="object-cover" />
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <Reveal>
              <p className="kicker text-wine">ჩვენი ისტორია</p>
              <h2 className="headline mt-6 text-[clamp(2.3rem,4.6vw,4rem)] text-wine">მაგიდა, რომელსაც დრო არ ზღუდავს</h2>
            </Reveal>
            <Reveal delay={100} className="mt-8 space-y-5 text-[1.02rem] leading-[1.85] text-bark/85">
              <p>
                <span className="float-left mr-3 mt-1 font-logo text-[4.2rem] leading-[0.8] text-gold">T</span>
                ERRAZZA დაიბადა ერთი მარტივი იდეიდან: ძველი თბილისის ეზოების სითბო და ევროპული რესტორნის სიზუსტე ერთ სივრცეში
                გავაერთიანოთ. აქ ვახშამი არ არის მხოლოდ კვება — ეს არის საღამო, რომელიც ნელა, ხმამაღალი სიცილითა და კარგი საუბრით მიედინება.
              </p>
              <p>
                ჩვენი სამზარეულო ყოველ დილით ბაზრის პროდუქტით იწყება. ვამზადებთ იმდენს, რამდენიც საჭიროა, და ვცდილობთ, თითოეულ კერძში
                ინგრედიენტის ნამდვილი გემო შევინარჩუნოთ.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-24 grid gap-10 border-t border-wine/20 pt-12 md:grid-cols-3 lg:mt-32">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100}>
              <span className="font-logo text-[1.6rem] italic text-gold">{p.n}</span>
              <h3 className="headline mt-3 text-[1.7rem] text-wine">{p.title}</h3>
              <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-bark/75">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

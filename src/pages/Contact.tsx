import { Camera, Clock3, Mail, MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react'
import { HOURS } from '../config/hours'
import { ADDRESS, EMAIL, ORDER_URL, PHONE, PHONE_TEL, SOCIALS } from '../config/site'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'

const DAY_LABELS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const addressText = `${ADDRESS.line1}, ${ADDRESS.city}, ${ADDRESS.county}, ${ADDRESS.postcode}`
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`

const CONTACT_CARDS = [
  { Icon: Phone, label: 'Call the shack', value: PHONE, href: `tel:${PHONE_TEL}`, note: 'Best for an order already in progress.' },
  { Icon: Mail, label: 'Email us', value: EMAIL, href: `mailto:${EMAIL}`, note: 'General questions, feedback and business enquiries.' },
  { Icon: MapPin, label: 'Visit us', value: `${ADDRESS.line1}, ${ADDRESS.city}`, href: directionsUrl, note: `${ADDRESS.county} · ${ADDRESS.postcode}` },
] as const

export function Contact() {
  return (
    <div className="pb-20">
      <header className="border-b border-grease bg-white px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <SectionHeading as="h1" eyebrow="Contact us" body="Questions, feedback or help with an order? Reach the ZeeZee’s team using the quickest option below.">Let&rsquo;s Talk</SectionHeading>
          <Button href={ORDER_URL} target="_blank" rel="noreferrer"><ShoppingBag size={17} /> Order online</Button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <section className="grid gap-4 md:grid-cols-3">
          {CONTACT_CARDS.map(({ Icon, label, value, href, note }) => (
            <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="group rounded-xl border border-grease bg-white p-5 shadow-[0_8px_28px_rgba(63,39,24,0.06)] transition-transform hover:-translate-y-1 sm:p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember text-white"><Icon size={20} /></span>
              <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ember">{label}</p>
              <h2 className="mt-1 break-words font-display text-xl font-black text-inkl group-hover:text-ember">{value}</h2>
              <p className="mt-2 font-body text-sm leading-relaxed text-ash">{note}</p>
            </a>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-xl bg-ember p-6 text-white sm:p-10">
            <MessageCircle size={28} />
            <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white/75">How can we help?</p>
            <h2 className="mt-2 font-display text-3xl font-black uppercase leading-none sm:text-5xl">Send the useful details</h2>
            <p className="mt-5 max-w-[58ch] font-body text-sm leading-relaxed text-white/90 sm:text-base">For order help, include your order name, platform, approximate time and the items concerned. For allergies, always call before ordering so the team can discuss ingredients and kitchen handling directly.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`mailto:${EMAIL}?subject=ZeeZee's enquiry`} className="bg-white text-ember hover:bg-coal">Email the team</Button>
              <Button href={SOCIALS.instagram} target="_blank" rel="noreferrer" variant="ghost" className="border-white/50 text-white hover:border-white"><Camera size={17} /> Instagram</Button>
            </div>
          </div>

          <div className="rounded-xl border border-grease bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3"><Clock3 className="text-ember" size={22} /><h2 className="font-display text-2xl font-black uppercase text-inkl">Opening hours</h2></div>
            <dl className="mt-5 divide-y divide-grease border-y border-grease">
              {DAY_LABELS.map((label, index) => {
                const hours = HOURS[index]
                return <div key={label} className="flex justify-between gap-4 py-2.5 font-mono text-xs sm:text-sm"><dt className="font-bold text-inkl">{label}</dt><dd className="text-right text-ash">{hours ? `${hours.open} – ${hours.close}` : 'Closed'}</dd></div>
              })}
            </dl>
          </div>
        </section>

        <p className="mt-8 text-center font-body text-xs leading-relaxed text-ash">Please do not send card details or other sensitive payment information by email or social media.</p>
      </div>
    </div>
  )
}

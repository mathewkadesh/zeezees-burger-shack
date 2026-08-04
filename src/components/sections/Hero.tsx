import { isOpenNow } from '../../config/hours'
import { ORDER_URL } from '../../config/site'
import { withBase } from '../../lib/withBase'
import { Eyebrow } from '../ui/Eyebrow'
import { Button } from '../ui/Button'

export function Hero() {
  const status = isOpenNow()
  const statusLine = status.open
    ? `Open now · closes ${status.closesAt}`
    : `Closed · opens ${status.opensDay === 'today' ? 'today' : status.opensDay} ${status.opensAt}`

  return (
    <section className="bg-coal relative flex min-h-[90vh] flex-col justify-center overflow-hidden px-4 py-24 sm:px-6">
      <img
        src={withBase('/images/zeezees/hero/zeezees-burger-hero.webp')}
        alt=""
        width={2400}
        height={1600}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[68%_center] sm:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,16,14,0.98)_0%,rgba(20,16,14,0.9)_40%,rgba(20,16,14,0.2)_78%)]" />
      <div className="relative mx-auto w-full max-w-6xl">
        <Eyebrow>Coalville · LE67</Eyebrow>
        <h1 className="mt-3 font-display text-[clamp(3rem,9vw,7rem)] leading-[0.88] font-black tracking-tight text-white uppercase">
          Smashed. <span className="text-ember">Seared.</span> Sorted.
        </h1>
        <p className="mt-6 max-w-[42rem] font-body text-base text-white">
          Homemade smash burgers, marinaded chicken and loaded fries. Made to order on Hotel
          Street.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={ORDER_URL} target="_blank" rel="noreferrer">
            Order Online
          </Button>
          <Button href="/menu" variant="ghost" className="border-white/40 text-white hover:border-white">
            See the Menu
          </Button>
        </div>
        <p className={`mt-8 font-mono text-xs uppercase tracking-[0.1em] ${status.open ? 'text-pickle' : 'text-ash'}`}>
          {statusLine}
        </p>
      </div>
    </section>
  )
}

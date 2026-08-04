import { ORDER_URL } from '../../config/site'
import { formatPrice } from '../../lib/formatPrice'
import { SectionHeading } from '../ui/SectionHeading'
import { DishImage } from '../ui/DishImage'

const SIGNATURES = [
  { slug: 'zeezees-classic-smash', name: 'Zeezees Classic Smash', price: 795, image: '/images/zeezees/menu/burgers/zeezees-classic-smash.webp', alt: 'Two-patty smash burger with American cheese, lettuce, tomato and sauces' },
  { slug: 'triple-bypass', name: 'Triple Bypass', price: 1150, image: '/images/zeezees/menu/burgers/triple-bypass.webp', alt: 'Chicken fillets and a smash patty with cheese, coleslaw and sriracha mayo' },
  { slug: 'dirty-burger-fries', name: 'Dirty Burger Fries', price: 895, image: '/images/zeezees/menu/loaded-fries/dirty-burger-fries.webp', alt: 'Loaded fries with chopped smash patties, cheese, burger sauce and gherkins' },
]

export function SignatureRow() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24">
      <SectionHeading eyebrow="Start here">The Fastest Way In</SectionHeading>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {SIGNATURES.map((item) => (
          <a
            key={item.slug}
            href={ORDER_URL}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col gap-3"
          >
            <DishImage src={item.image} name={item.name} alt={item.alt} className="transition-transform duration-[400ms] group-hover:scale-[1.03]" />
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-body text-base font-semibold text-inkl">{item.name}</span>
              <span className="font-mono text-[1.0625rem] font-bold text-ember">{formatPrice(item.price)}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

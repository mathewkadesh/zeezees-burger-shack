import { SOCIALS } from '../../config/site'
import { withBase } from '../../lib/withBase'
import { SectionHeading } from '../ui/SectionHeading'

const TILES = [
  { src: '/images/zeezees/instagram/instagram-classic-smash.webp', alt: 'Classic smash burger with cheese and pickles' },
  { src: '/images/zeezees/instagram/instagram-loaded-fries.webp', alt: 'Loaded fries topped with chopped beef, cheese and pickles' },
  { src: '/images/zeezees/instagram/instagram-smash-box.webp', alt: 'Burger feast with fries, chicken tenders and shakes' },
  { src: '/images/zeezees/instagram/instagram-kitchen-action.webp', alt: 'Smash patties cooking on a stainless-steel flat-top grill' },
]

export function InstagramGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24">
      <a href={SOCIALS.instagram} target="_blank" rel="noreferrer" className="group inline-block">
        <SectionHeading eyebrow="From the grill">Follow Zeezees</SectionHeading>
        <span className="text-ash group-hover:text-flare mt-2 block font-mono text-xs uppercase tracking-[0.1em]">@zeezees_burger_shack</span>
      </a>
      <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-4">
        {TILES.map((tile) => (
          <a key={tile.src} href={SOCIALS.instagram} target="_blank" rel="noreferrer" aria-label="View Zeezees on Instagram" className="overflow-hidden rounded-md">
            <img src={withBase(tile.src)} alt={tile.alt} width={1200} height={1200} loading="lazy" decoding="async" className="aspect-square h-full w-full object-cover transition-transform duration-[400ms] hover:scale-[1.03]" />
          </a>
        ))}
      </div>
    </section>
  )
}

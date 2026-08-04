import { SectionHeading } from '../components/ui/SectionHeading'
import { withBase } from '../lib/withBase'

const IMAGES = [
  { src: '/images/zeezees/gallery/gallery-signature-burger-closeup.webp', alt: 'Classic smash burger with melted cheese and pickles', ratio: 'aspect-square' },
  { src: '/images/zeezees/gallery/gallery-smash-patties-flat-top.webp', alt: 'Smash patties cooking on a stainless-steel flat-top grill', ratio: 'aspect-4/3' },
  { src: '/images/zeezees/gallery/gallery-cheese-melt-action.webp', alt: 'Cheese melting over crisp-edged smash patties', ratio: 'aspect-4/3' },
  { src: '/images/zeezees/gallery/gallery-fries-seasoning.webp', alt: 'Golden fries being seasoned in a restaurant kitchen', ratio: 'aspect-4/3' },
  { src: '/images/zeezees/gallery/gallery-loaded-fries-overhead.webp', alt: 'Loaded fries with chopped beef, cheese, onions and pickles', ratio: 'aspect-square' },
  { src: '/images/zeezees/gallery/gallery-shake-preparation.webp', alt: 'Vanilla milkshake being poured into a takeaway cup', ratio: 'aspect-3/4' },
  { src: '/images/zeezees/gallery/gallery-order-packing.webp', alt: 'Double smash burger packed in a kraft takeaway box', ratio: 'aspect-3/4' },
  { src: '/images/zeezees/gallery/gallery-kitchen-detail.webp', alt: 'Clean burger kitchen preparation station and takeaway boxes', ratio: 'aspect-4/3' },
  { src: '/images/zeezees/gallery/gallery-food-collection.webp', alt: 'Takeaway burger order ready on the collection counter', ratio: 'aspect-3/4' },
  { src: '/images/zeezees/gallery/gallery-table-spread.webp', alt: 'Table spread of smash burgers, loaded fries, chicken and shakes', ratio: 'aspect-4/3' },
  { src: '/images/zeezees/gallery/gallery-triple-bypass.webp', alt: 'Triple smash burger with cheese, pickles and onions', ratio: 'aspect-square' },
  { src: '/images/zeezees/gallery/gallery-burger-and-fries.webp', alt: 'Double smash burger with a small serving of fries', ratio: 'aspect-3/2' },
]

export function Gallery() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading as="h1" eyebrow="Gallery" body="A taste of the flat-top, the loaded fries and the late-night collection counter.">The Food</SectionHeading>
      <p className="text-ash mt-4 max-w-[68ch] font-body text-xs">Temporary AI-created food imagery is shown while authentic Zeezees photography is being prepared.</p>
      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {IMAGES.map((image) => (
          <figure key={image.src} className="mb-4 break-inside-avoid overflow-hidden rounded-md bg-soot">
            <img src={withBase(image.src)} alt={image.alt} width={image.ratio === 'aspect-3/4' ? 1200 : 1600} height={image.ratio === 'aspect-3/4' ? 1600 : 1200} loading="lazy" decoding="async" className={`${image.ratio} w-full object-cover`} />
          </figure>
        ))}
      </div>
    </div>
  )
}

import type { Item } from '../../data/menu'
import { formatPrice } from '../../lib/formatPrice'
import { Tag } from '../ui/Tag'
import { Stamp } from '../ui/Stamp'
import { DishImage } from '../ui/DishImage'
import { AddToCartButton } from '../cart/AddToCartButton'

export function MenuItemRow({ item }: { item: Item }) {
  const isOut = item.status === 'out'

  return (
    <li
      className={`group overflow-hidden rounded-lg border border-grease bg-white shadow-[0_8px_28px_rgba(63,39,24,0.07)] transition-transform duration-200 hover:-translate-y-1 ${isOut ? 'opacity-65' : ''}`}
      aria-label={isOut ? `${item.name}, sold out` : undefined}
    >
      <div className="relative overflow-hidden bg-paper-2">
        <DishImage
          src={item.image}
          name={item.name}
          alt={item.image ? item.name : ''}
          className="rounded-none transition-transform duration-[400ms] group-hover:scale-[1.035]"
        />
        {item.status && (
          <span className="absolute right-1.5 top-1.5 origin-top-right scale-75 sm:right-3 sm:top-3 sm:scale-100">
            <Stamp label={item.status === 'out' ? 'SOLD OUT' : 'LOW STOCK'} />
          </span>
        )}
      </div>
      <div className="flex flex-col p-2.5 min-[390px]:p-3 sm:min-h-48 sm:p-5">
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
          <h3 className="font-display text-sm font-extrabold leading-tight tracking-tight text-inkl uppercase sm:text-xl">
            {item.name}
          </h3>
          <span className="shrink-0 rounded-full bg-ember px-2.5 py-1 font-mono text-xs font-bold text-white sm:px-3 sm:text-sm">
            {formatPrice(item.price)}
          </span>
        </div>
        {item.tags && (
          <div className="mt-2 flex flex-wrap gap-1 sm:mt-3">
            {item.tags.map((tag) => <Tag key={tag} kind={tag} />)}
          </div>
        )}
        {item.desc && (
          <p className="mt-2 font-body text-[11px] leading-snug text-ash sm:mt-3 sm:text-sm sm:leading-relaxed">
            <span className="font-semibold text-inkl">Includes:</span> {item.desc}
          </p>
        )}
        <AddToCartButton
          slug={item.slug}
          name={item.name}
          price={item.price}
          image={item.image}
          disabled={isOut}
          className="mt-3 sm:mt-4"
        />
      </div>
    </li>
  )
}

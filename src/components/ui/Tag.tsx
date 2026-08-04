import { cn } from '../../lib/cn'
import type { Item } from '../../data/menu'

type TagKind = NonNullable<Item['tags']>[number]

const LABELS: Record<TagKind, string> = {
  veg: 'Veg',
  vegan: 'Vegan',
  spicy: 'Spicy',
  new: 'New',
  signature: 'Signature',
}

const CLASSES: Record<TagKind, string> = {
  veg: 'border-pickle text-pickle',
  vegan: 'border-pickle text-pickle',
  spicy: 'border-chilli text-chilli',
  new: 'border-flare text-flare',
  signature: 'border-ember text-ember',
}

export function Tag({ kind }: { kind: TagKind }) {
  return (
    <span
      className={cn(
        'rounded-sm border px-1.5 py-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.1em]',
        CLASSES[kind],
      )}
    >
      {LABELS[kind]}
    </span>
  )
}

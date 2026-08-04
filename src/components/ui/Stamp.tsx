import { cn } from '../../lib/cn'

type StampProps = {
  label: 'SOLD OUT' | 'LOW STOCK'
}

export function Stamp({ label }: StampProps) {
  const isSoldOut = label === 'SOLD OUT'

  return (
    <span
      role="img"
      aria-label={label === 'SOLD OUT' ? 'Sold out' : 'Low stock'}
      className={cn(
        'inline-block rotate-[-8deg] rounded-sm border-2 px-2 py-0.5 font-display text-xs font-black uppercase tracking-wide opacity-85 mix-blend-multiply',
        isSoldOut ? 'border-chilli text-chilli' : 'border-flare text-flare',
      )}
    >
      {label}
    </span>
  )
}

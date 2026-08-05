import { useState } from 'react'
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useCart } from '../../lib/cart/useCart'
import { cn } from '../../lib/cn'

type AddToCartButtonProps = {
  slug: string
  name: string
  price: number
  image?: string
  disabled?: boolean
  className?: string
}

export function AddToCartButton({ slug, name, price, image, disabled, className }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  function handleAdd() {
    addItem({ slug, name, price, image }, qty)
    setQty(1)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  if (disabled) {
    return (
      <span className={cn('font-mono text-xs uppercase tracking-[0.08em] text-ash', className)}>Sold out</span>
    )
  }

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="border-grease flex items-center rounded-md border">
        <button
          type="button"
          aria-label={`Decrease quantity of ${name}`}
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="text-inkl hover:text-ember flex h-8 w-7 items-center justify-center"
        >
          <Minus size={13} strokeWidth={1.75} />
        </button>
        <span className="text-inkl w-4 text-center font-mono text-xs" aria-live="polite">
          {qty}
        </span>
        <button
          type="button"
          aria-label={`Increase quantity of ${name}`}
          onClick={() => setQty((q) => Math.min(20, q + 1))}
          className="text-inkl hover:text-ember flex h-8 w-7 items-center justify-center"
        >
          <Plus size={13} strokeWidth={1.75} />
        </button>
      </div>
      <button
        type="button"
        onClick={handleAdd}
        aria-label={`Add ${qty} ${name} to cart`}
        className="bg-ember hover:bg-chilli flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-white transition-colors sm:text-xs"
      >
        {justAdded ? (
          <>
            <Check size={13} strokeWidth={2} aria-hidden="true" /> Added
          </>
        ) : (
          <>
            <ShoppingBag size={13} strokeWidth={1.75} aria-hidden="true" /> Add
          </>
        )}
      </button>
    </div>
  )
}

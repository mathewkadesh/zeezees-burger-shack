import { useMemo, useState } from 'react'
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../lib/cart/useCart'
import { formatPrice } from '../lib/formatPrice'
import { CURRENT_OFFER } from '../data/offers'
import { ORDER_URL, PHONE, PHONE_TEL } from '../config/site'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { DishImage } from '../components/ui/DishImage'

const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i

type Fulfilment = 'collection' | 'delivery'

export function Cart() {
  const { lines, setQty, removeItem, subtotal, itemCount } = useCart()

  const [promoInput, setPromoInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)
  const [promoError, setPromoError] = useState<string | null>(null)

  const [fulfilment, setFulfilment] = useState<Fulfilment>('collection')
  const [postcode, setPostcode] = useState('')
  const [postcodeTouched, setPostcodeTouched] = useState(false)

  const postcodeValid = UK_POSTCODE.test(postcode.trim())
  const postcodeError = fulfilment === 'delivery' && postcodeTouched && !postcodeValid

  const discount = appliedPromo === CURRENT_OFFER.code ? Math.round(subtotal * 0.1) : 0
  const total = subtotal - discount

  const readyForPayment = itemCount > 0 && (fulfilment === 'collection' || postcodeValid)

  function applyPromo() {
    const code = promoInput.trim().toUpperCase()
    if (!code) return
    if (code === CURRENT_OFFER.code) {
      setAppliedPromo(code)
      setPromoError(null)
    } else {
      setAppliedPromo(null)
      setPromoError("That code isn't valid.")
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading as="h1" eyebrow="Your order" body="Build your order here, then continue to Square to pay securely.">
        Checkout
      </SectionHeading>

      {lines.length === 0 ? (
        <div className="border-grease bg-white mt-10 rounded-xl border p-10 text-center">
          <ShoppingBag aria-hidden="true" size={28} strokeWidth={1.5} className="text-ash mx-auto" />
          <p className="text-inkl mt-4 font-body text-base">Your cart is empty.</p>
          <Button href="/menu" className="mt-6">
            Browse the menu
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
          <div className="flex flex-col gap-8">
            <ul className="border-grease divide-grease divide-y rounded-xl border bg-white">
              {lines.map((line) => (
                <li key={line.slug} className="flex gap-4 p-4 sm:gap-5 sm:p-5">
                  <DishImage
                    src={line.image}
                    name={line.name}
                    alt=""
                    className="h-20 w-20 shrink-0 rounded-lg sm:h-24 sm:w-24"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-inkl min-w-0 font-body text-sm font-semibold sm:text-base">{line.name}</p>
                      <p className="shrink-0 font-mono text-sm font-bold whitespace-nowrap text-ember">
                        {formatPrice(line.price * line.qty)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="border-grease flex items-center rounded-md border">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${line.name}`}
                          onClick={() => setQty(line.slug, line.qty - 1)}
                          className="text-inkl hover:text-ember flex h-8 w-8 items-center justify-center"
                        >
                          <Minus size={14} strokeWidth={1.75} />
                        </button>
                        <span className="text-inkl w-6 text-center font-mono text-xs" aria-live="polite">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${line.name}`}
                          onClick={() => setQty(line.slug, line.qty + 1)}
                          className="text-inkl hover:text-ember flex h-8 w-8 items-center justify-center"
                        >
                          <Plus size={14} strokeWidth={1.75} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.slug)}
                        aria-label={`Remove ${line.name} from cart`}
                        className="text-ash hover:text-chilli flex items-center gap-1 font-mono text-xs uppercase tracking-[0.06em]"
                      >
                        <Trash2 aria-hidden="true" size={13} strokeWidth={1.75} /> Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-grease rounded-xl border bg-white p-5 sm:p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ash">Promo code</p>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code"
                  aria-label="Promo code"
                  className="border-grease text-inkl focus-visible:outline-flare min-h-11 flex-1 rounded-md border px-3 font-mono text-sm uppercase focus-visible:outline-2 focus-visible:outline-offset-2"
                />
                <Button type="button" variant="ghost" onClick={applyPromo}>
                  Apply
                </Button>
              </div>
              {appliedPromo && (
                <p className="text-pickle mt-2 font-mono text-xs">
                  {CURRENT_OFFER.code} applied — {CURRENT_OFFER.description}.
                </p>
              )}
              {promoError && <p className="text-chilli mt-2 font-mono text-xs">{promoError}</p>}
            </div>

            <div className="border-grease rounded-xl border bg-white p-5 sm:p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ash">Collection or delivery</p>
              <div className="mt-3 flex gap-3">
                {(['collection', 'delivery'] as const).map((option) => (
                  <label
                    key={option}
                    className={`min-h-11 flex-1 cursor-pointer rounded-md border px-4 py-2.5 text-center font-body text-sm font-semibold capitalize transition-colors ${
                      fulfilment === option
                        ? 'border-ember bg-ember text-white'
                        : 'border-grease text-inkl hover:border-ember'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fulfilment"
                      value={option}
                      checked={fulfilment === option}
                      onChange={() => setFulfilment(option)}
                      className="sr-only"
                    />
                    {option}
                  </label>
                ))}
              </div>

              {fulfilment === 'delivery' && (
                <div className="mt-4">
                  <label htmlFor="postcode" className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-ash">
                    Delivery postcode
                  </label>
                  <input
                    id="postcode"
                    type="text"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    onBlur={() => setPostcodeTouched(true)}
                    placeholder="e.g. LE67 3EP"
                    aria-invalid={postcodeError}
                    aria-describedby={postcodeError ? 'postcode-error' : undefined}
                    className={`text-inkl focus-visible:outline-flare mt-2 min-h-11 w-full max-w-xs rounded-md border px-3 font-mono text-sm uppercase focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      postcodeError ? 'border-chilli' : 'border-grease'
                    }`}
                  />
                  {postcodeError && (
                    <p id="postcode-error" className="text-chilli mt-1.5 font-mono text-xs">
                      Enter a valid UK postcode.
                    </p>
                  )}
                  <p className="text-ash mt-2 max-w-md font-body text-xs">
                    Delivery availability and any delivery fee for this postcode are confirmed on the
                    Square checkout, not here.
                  </p>
                </div>
              )}
            </div>
          </div>

          <OrderSummary
            subtotal={subtotal}
            discount={discount}
            total={total}
            readyForPayment={readyForPayment}
          />
        </div>
      )}
    </div>
  )
}

function OrderSummary({
  subtotal,
  discount,
  total,
  readyForPayment,
}: {
  subtotal: number
  discount: number
  total: number
  readyForPayment: boolean
}) {
  const lines = useMemo(
    () => [
      { label: 'Subtotal', value: formatPrice(subtotal) },
      ...(discount > 0 ? [{ label: 'Discount', value: `−${formatPrice(discount)}` }] : []),
    ],
    [subtotal, discount],
  )

  return (
    <aside className="border-grease sticky top-24 rounded-xl border bg-white p-5 sm:p-6">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ash">Order summary</p>
      <dl className="mt-4 flex flex-col gap-2">
        {lines.map((line) => (
          <div key={line.label} className="flex justify-between font-mono text-sm">
            <dt className="text-inkl">{line.label}</dt>
            <dd className={line.label === 'Discount' ? 'text-pickle' : 'text-inkl'}>{line.value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-grease mt-4 flex justify-between border-t pt-4 font-mono text-base font-bold">
        <span className="text-inkl">Total</span>
        <span className="text-ember">{formatPrice(total)}</span>
      </div>

      {readyForPayment ? (
        <Button href={ORDER_URL} target="_blank" rel="noreferrer" className="mt-6 w-full justify-center">
          Continue to Payment
        </Button>
      ) : (
        <button
          type="button"
          disabled
          className="bg-ember/40 mt-6 flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-md font-body text-sm font-semibold uppercase tracking-[0.06em] text-white/70"
        >
          Continue to Payment
        </button>
      )}
      <p className="text-ash mt-3 flex items-start gap-1.5 font-body text-xs leading-relaxed">
        <ShieldCheck aria-hidden="true" size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" />
        This site doesn&rsquo;t take payment. You&rsquo;ll re-add these items on ZeeZee&rsquo;s secure
        Square checkout to pay — nothing here is shared with Square automatically.
      </p>
      <a
        href={`tel:${PHONE_TEL}`}
        className="text-ash hover:text-ember mt-4 block text-center font-mono text-xs underline underline-offset-4"
      >
        Prefer to order by phone? Call <span className="whitespace-nowrap">{PHONE}</span>
      </a>
    </aside>
  )
}

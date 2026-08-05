import { NavLink } from 'react-router-dom'
import { Flame, Phone, ShoppingBag } from 'lucide-react'
import { cn } from '../../lib/cn'
import { ORDER_URL, PHONE, PHONE_TEL } from '../../config/site'
import { useCart } from '../../lib/cart/useCart'
import { Button } from '../ui/Button'

const NAV_LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/deals', label: 'Deals' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const { itemCount } = useCart()

  return (
    <header className="border-grease bg-soot/95 sticky top-0 z-40 border-b shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          className="flex items-center gap-2 font-display text-lg font-black tracking-tight text-bone uppercase"
        >
          <Flame aria-hidden="true" size={20} strokeWidth={1.5} className="text-ember" />
          ZeeZee&rsquo;s
        </NavLink>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'font-body text-sm font-semibold uppercase tracking-[0.04em] transition-colors',
                  isActive ? 'text-ember' : 'text-bone hover:text-ember',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${PHONE_TEL}`}
            aria-label={`Call ${PHONE}`}
            className="text-bone hover:text-ember hidden items-center gap-1.5 font-mono text-sm sm:flex"
          >
            <Phone aria-hidden="true" size={16} strokeWidth={1.5} />
            {PHONE}
          </a>
          <NavLink
            to="/cart"
            aria-label={itemCount > 0 ? `Your order, ${itemCount} item${itemCount === 1 ? '' : 's'}` : 'Your order'}
            className="text-bone hover:text-ember relative flex h-11 w-11 items-center justify-center"
          >
            <ShoppingBag aria-hidden="true" size={20} strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="bg-ember absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </NavLink>
          <Button href={ORDER_URL} target="_blank" rel="noreferrer" className="text-xs sm:text-sm">
            Order Online
          </Button>
        </div>
      </div>
    </header>
  )
}

import { useEffect, useState, type ReactNode } from 'react'
import { CartContext, type CartLine, type NewLineInput } from './context'

const STORAGE_KEY = 'zeezees-cart'

function loadInitial(): CartLine[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadInitial)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  }, [lines])

  function addItem(item: NewLineInput, qty = 1) {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === item.slug)
      if (existing) {
        return prev.map((l) => (l.slug === item.slug ? { ...l, qty: l.qty + qty } : l))
      }
      return [...prev, { ...item, qty }]
    })
  }

  function removeItem(slug: string) {
    setLines((prev) => prev.filter((l) => l.slug !== slug))
  }

  function setQty(slug: string, qty: number) {
    if (qty <= 0) {
      removeItem(slug)
      return
    }
    setLines((prev) => prev.map((l) => (l.slug === slug ? { ...l, qty } : l)))
  }

  function clear() {
    setLines([])
  }

  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0)
  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0)

  return (
    <CartContext.Provider value={{ lines, addItem, removeItem, setQty, clear, subtotal, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

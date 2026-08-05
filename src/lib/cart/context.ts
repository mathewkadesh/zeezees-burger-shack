import { createContext } from 'react'

export type CartLine = {
  slug: string
  name: string
  price: number // pence, unit price
  qty: number
  image?: string
}

export type NewLineInput = {
  slug: string
  name: string
  price: number
  image?: string
}

export type CartContextValue = {
  lines: CartLine[]
  addItem: (item: NewLineInput, qty?: number) => void
  removeItem: (slug: string) => void
  setQty: (slug: string, qty: number) => void
  clear: () => void
  subtotal: number // pence
  itemCount: number
}

export const CartContext = createContext<CartContextValue | null>(null)

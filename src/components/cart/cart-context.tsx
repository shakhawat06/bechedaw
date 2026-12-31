"use client"

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react"

export type CartItem = {
  productId: string
  title: string
  price: number
  image: string
  sellerEmail: string
  sellerName: string
  stock: number
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  itemCount: number
  subtotal: number
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void
  updateQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = "bechedaw_cart_v1"
const EMPTY_ITEMS: CartItem[] = []

let cachedRaw: string | null = null
let cachedItems: CartItem[] = EMPTY_ITEMS
const listeners = new Set<() => void>()

function emitChange() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) emitChange()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function getSnapshot(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) return cachedItems
    cachedRaw = raw
    cachedItems = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_ITEMS
    return cachedItems
  } catch {
    return EMPTY_ITEMS
  }
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS
}

function writeItems(next: CartItem[]) {
  try {
    const raw = JSON.stringify(next)
    cachedRaw = raw
    cachedItems = next
    localStorage.setItem(STORAGE_KEY, raw)
    emitChange()
  } catch {
    // ignore storage errors
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  function addItem(item: Omit<CartItem, "quantity">, quantity = 1) {
    const existing = items.find((i) => i.productId === item.productId)
    if (existing) {
      writeItems(
        items.map((i) =>
          i.productId === item.productId
            ? { ...i, quantity: Math.min(i.stock || 99, i.quantity + quantity) }
            : i
        )
      )
    } else {
      writeItems([...items, { ...item, quantity: Math.min(item.stock || 99, quantity) }])
    }
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }
    writeItems(
      items.map((i) =>
        i.productId === productId
          ? { ...i, quantity: Math.min(i.stock || 99, quantity) }
          : i
      )
    )
  }

  function removeItem(productId: string) {
    writeItems(items.filter((i) => i.productId !== productId))
  }

  function clearCart() {
    writeItems(EMPTY_ITEMS)
  }

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return ctx
}

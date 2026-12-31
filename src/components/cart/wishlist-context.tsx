"use client"

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react"

export type WishlistItem = {
  productId: string
  title: string
  price: number
  image: string
  sellerEmail: string
  sellerName: string
  stock: number
}

type WishlistContextValue = {
  items: WishlistItem[]
  count: number
  isWishlisted: (productId: string) => boolean
  toggleWishlist: (item: WishlistItem) => boolean
  removeWishlist: (productId: string) => void
}

const WishlistContext = createContext<WishlistContextValue | null>(null)
const STORAGE_KEY = "bechedaw_wishlist_v1"
const EMPTY_ITEMS: WishlistItem[] = []

let cachedRaw: string | null = null
let cachedItems: WishlistItem[] = EMPTY_ITEMS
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

function getSnapshot(): WishlistItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) return cachedItems
    cachedRaw = raw
    cachedItems = raw ? (JSON.parse(raw) as WishlistItem[]) : EMPTY_ITEMS
    return cachedItems
  } catch {
    return EMPTY_ITEMS
  }
}

function getServerSnapshot(): WishlistItem[] {
  return EMPTY_ITEMS
}

function writeItems(next: WishlistItem[]) {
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

export function WishlistProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  function isWishlisted(productId: string) {
    return items.some((i) => i.productId === productId)
  }

  function toggleWishlist(item: WishlistItem): boolean {
    if (isWishlisted(item.productId)) {
      writeItems(items.filter((i) => i.productId !== item.productId))
      return false
    }
    writeItems([...items, item])
    return true
  }

  function removeWishlist(productId: string) {
    writeItems(items.filter((i) => i.productId !== productId))
  }

  return (
    <WishlistContext.Provider
      value={{
        items,
        count: items.length,
        isWishlisted,
        toggleWishlist,
        removeWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return ctx
}

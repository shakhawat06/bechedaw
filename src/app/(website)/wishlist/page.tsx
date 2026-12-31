"use client"

import Link from "next/link"
import { ArrowRight, Heart, ShoppingCart, Trash2 } from "lucide-react"

import { useWishlist } from "@/components/cart/wishlist-context"
import { useCart } from "@/components/cart/cart-context"
import { toast } from "@/components/ui/toast"

export default function WishlistPage() {
  const { items, removeWishlist } = useWishlist()
  const { addItem } = useCart()

  function handleMoveToCart(item: (typeof items)[number]) {
    addItem(item, 1)
    removeWishlist(item.productId)
    toast.add({
      type: "success",
      description: `${item.title} moved to cart.`,
    })
  }

  return (
    <main className="flex-1 pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">My Wishlist</h1>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-card/60 p-12 text-center">
            <Heart className="mx-auto size-12 text-muted-foreground" />
            <h2 className="mt-4 text-lg font-semibold">No saved items yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Save products you like and come back anytime to buy them.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2f6bff] px-5 py-2.5 text-sm font-medium text-white hover:brightness-110"
            >
              Browse Marketplace
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card/60"
              >
                <Link
                  href={`/products/${item.productId}`}
                  className="aspect-[4/3] overflow-hidden bg-muted"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="size-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <Link
                    href={`/products/${item.productId}`}
                    className="line-clamp-2 font-semibold hover:text-[#6ea8ff]"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 text-base font-bold text-[#6ea8ff]">
                    ${Number(item.price).toFixed(2)}
                  </p>
                  <div className="mt-auto flex gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => handleMoveToCart(item)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#2f6bff] px-3 py-2 text-xs font-medium text-white hover:brightness-110"
                    >
                      <ShoppingCart className="size-3.5" />
                      Move to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => removeWishlist(item.productId)}
                      aria-label="Remove from wishlist"
                      className="rounded-lg border border-destructive/40 px-2.5 py-2 text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Flame, ShoppingCart } from "lucide-react"

import type { ProductDocument } from "@/lib/product-options"
import { useCart } from "@/components/cart/cart-context"
import { toast } from "@/components/ui/toast"

function useCountdown(initialSeconds = 5 * 3600 + 42 * 60 + 18) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : initialSeconds))
    }, 1000)
    return () => clearInterval(id)
  }, [initialSeconds])

  const h = String(Math.floor(secondsLeft / 3600)).padStart(2, "0")
  const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0")
  const s = String(secondsLeft % 60).padStart(2, "0")
  return { h, m, s }
}

export function FlashSale({ products }: { products: ProductDocument[] }) {
  const { h, m, s } = useCountdown()
  const { addItem } = useCart()

  const saleItems = products
    .filter((p) => p.approvalStatus === "approved" && p.isAvailable !== false)
    .slice(0, 6)

  if (saleItems.length === 0) return null

  function handleAdd(product: ProductDocument) {
    addItem({
      productId: product._id,
      title: product.title,
      price: product.price,
      image: product.image,
      sellerEmail: product.sellerEmail,
      sellerName: product.sellerName,
      stock: product.stock ?? 10,
    })
    toast.add({
      type: "success",
      description: `${product.title} added to cart.`,
    })
  }

  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card/60 p-5">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#6ea8ff] sm:text-xl">
                <Flame className="size-5 fill-current text-[#2f6bff]" />
                Flash Sale
              </h2>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-muted-foreground">Ending in</span>
                <span className="rounded bg-[#2f6bff] px-2 py-1 font-mono font-bold text-white">
                  {h}
                </span>
                <span>:</span>
                <span className="rounded bg-[#2f6bff] px-2 py-1 font-mono font-bold text-white">
                  {m}
                </span>
                <span>:</span>
                <span className="rounded bg-[#2f6bff] px-2 py-1 font-mono font-bold text-white">
                  {s}
                </span>
              </div>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-1 rounded-lg border border-[#2f6bff]/50 px-3 py-1.5 text-xs font-semibold text-[#6ea8ff] transition hover:bg-[#2f6bff] hover:text-white"
            >
              SHOP MORE
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {/* Grid */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {saleItems.map((product) => {
              const discountPct =
                product.originalPrice && product.originalPrice > product.price
                  ? Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )
                  : null

              return (
                <div
                  key={product._id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border/70 bg-background/60 transition hover:border-[#2f6bff]/50"
                >
                  <Link
                    href={`/products/${product._id}`}
                    className="relative aspect-square overflow-hidden bg-muted"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.title}
                      className="size-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    {discountPct && (
                      <span className="absolute top-2 left-2 rounded bg-[#2f6bff] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        -{discountPct}%
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-3">
                    <Link
                      href={`/products/${product._id}`}
                      className="line-clamp-2 text-xs font-medium text-foreground group-hover:text-[#6ea8ff]"
                    >
                      {product.title}
                    </Link>

                    <div className="mt-auto pt-2">
                      <p className="text-sm font-bold text-[#6ea8ff]">
                        ${Number(product.price).toFixed(2)}
                      </p>
                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <p className="text-[11px] text-muted-foreground line-through">
                            ${Number(product.originalPrice).toFixed(2)}
                          </p>
                        )}
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className="mt-2 flex w-full items-center justify-center gap-1 rounded-md bg-[#2f6bff]/15 py-1.5 text-[11px] font-semibold text-[#6ea8ff] transition hover:bg-[#2f6bff] hover:text-white"
                      >
                        <ShoppingCart className="size-3" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

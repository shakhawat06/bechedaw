"use client"

import Link from "next/link"
import { ArrowRight, ShoppingCart, Store } from "lucide-react"

import type { ProductDocument } from "@/lib/product-options"
import { useCart } from "@/components/cart/cart-context"
import { toast } from "@/components/ui/toast"

export function JustForYou({ products }: { products: ProductDocument[] }) {
  const { addItem } = useCart()

  const approved = products
    .filter((p) => p.approvalStatus === "approved" && p.isAvailable !== false)
    .slice(0, 12)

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
    <section className="py-8 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              Just For You
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Fresh picks from verified sellers on BecheDaw
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6ea8ff] hover:underline"
          >
            View all products
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {approved.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-card/50 p-10 text-center">
            <Store className="mx-auto size-10 text-[#2f6bff]" />
            <h3 className="mt-3 text-base font-semibold">
              Marketplace products will appear here
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign up as a seller to publish products, then approve them from the Admin dashboard.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link
                href="/signup"
                className="rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
              >
                Become a Seller
              </Link>
              <Link
                href="/products"
                className="rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
              >
                Go to Shop
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {approved.map((product) => {
              const outOfStock =
                typeof product.stock === "number" && product.stock <= 0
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
                  className="group flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card/60 transition hover:border-[#2f6bff]/50"
                >
                  <Link
                    href={`/products/${product._id}`}
                    className="relative aspect-[4/3] overflow-hidden bg-muted"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.title}
                      className="size-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    {discountPct && (
                      <span className="absolute top-2.5 left-2.5 rounded bg-[#2f6bff] px-2 py-0.5 text-xs font-bold text-white">
                        -{discountPct}%
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[11px] text-muted-foreground">
                      {product.category}
                    </span>
                    <Link
                      href={`/products/${product._id}`}
                      className="mt-1 line-clamp-2 text-sm font-semibold group-hover:text-[#6ea8ff]"
                    >
                      {product.title}
                    </Link>

                    <div className="mt-auto pt-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-bold text-[#6ea8ff]">
                          ${Number(product.price).toFixed(2)}
                        </span>
                        {product.originalPrice &&
                          product.originalPrice > product.price && (
                            <span className="text-xs text-muted-foreground line-through">
                              ${Number(product.originalPrice).toFixed(2)}
                            </span>
                          )}
                      </div>

                      <div className="mt-3 flex gap-2">
                        <Link
                          href={`/products/${product._id}`}
                          className="flex-1 rounded-lg border border-input py-1.5 text-center text-xs font-medium hover:bg-muted"
                        >
                          Details
                        </Link>
                        <button
                          type="button"
                          disabled={outOfStock}
                          onClick={() => handleAdd(product)}
                          className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#2f6bff] px-3 py-1.5 text-xs font-medium text-white hover:brightness-110 disabled:opacity-50"
                        >
                          <ShoppingCart className="size-3.5" />
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

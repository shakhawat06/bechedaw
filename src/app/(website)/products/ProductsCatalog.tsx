"use client"

import { Suspense, useMemo, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Search, ShoppingCart, Store, Tag } from "lucide-react"

import { PRODUCT_CATEGORIES, type ProductDocument } from "@/lib/product-options"
import { useCart } from "@/components/cart/cart-context"
import { toast } from "@/components/ui/toast"

function CatalogContent({ products }: { products: ProductDocument[] }) {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") ?? "All"
  const initialSearch = searchParams.get("search") ?? ""

  const [category, setCategory] = useState(initialCategory)
  const [search, setSearch] = useState(initialSearch)
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">("newest")
  const { addItem } = useCart()

  const approvedProducts = useMemo(
    () =>
      products.filter(
        (p) => p.approvalStatus === "approved" && p.isAvailable !== false
      ),
    [products]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = approvedProducts.filter((p) => {
      const matchesCat = category === "All" || p.category === category
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.brand ?? "").toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price)
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price)
    }
    return list
  }, [approvedProducts, category, search, sortBy])

  function handleAddToCart(product: ProductDocument) {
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
    <main className="flex-1 pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#2f6bff] uppercase">
              BecheDaw Marketplace
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">
              Browse Products
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Showing {filtered.length} of {approvedProducts.length} available products
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, brands..."
                className="h-10 w-full rounded-lg border border-input bg-card/70 pr-3 pl-9 text-sm outline-none focus:border-[#2f6bff] sm:w-64"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "newest" | "price-asc" | "price-desc")
              }
              aria-label="Sort products"
              className="h-10 rounded-lg border border-input bg-card/70 px-3 text-sm outline-none focus:border-[#2f6bff]"
            >
              <option value="newest">Newest first</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {["All", ...PRODUCT_CATEGORIES].map((cat) => {
            const active = category === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-[#2f6bff] text-white shadow-sm shadow-[#2f6bff]/30"
                    : "border border-border bg-card/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-border bg-card/50 p-12 text-center">
            <Tag className="mx-auto size-10 text-muted-foreground" />
            <h2 className="mt-4 text-lg font-semibold">No products found</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing your search or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All")
                setSearch("")
              }}
              className="mt-4 rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => {
              const outOfStock = typeof product.stock === "number" && product.stock <= 0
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
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/70 transition hover:border-[#2f6bff]/50"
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
                      <span className="absolute top-2.5 left-2.5 rounded-md bg-[#2f6bff] px-2 py-0.5 text-xs font-bold text-white">
                        -{discountPct}%
                      </span>
                    )}
                    {outOfStock && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-xs font-semibold text-white uppercase">
                        Out of stock
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="truncate">{product.category}</span>
                      <span className="flex shrink-0 items-center gap-1">
                        <Store className="size-3" />
                        {product.sellerName}
                      </span>
                    </div>

                    <Link
                      href={`/products/${product._id}`}
                      className="mt-1.5 line-clamp-2 font-semibold text-foreground transition group-hover:text-[#6ea8ff]"
                    >
                      {product.title}
                    </Link>

                    <div className="mt-auto pt-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-[#6ea8ff]">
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
                          className="flex-1 rounded-lg border border-input py-2 text-center text-xs font-medium transition hover:bg-muted"
                        >
                          View Details
                        </Link>
                        <button
                          type="button"
                          disabled={outOfStock}
                          onClick={() => handleAddToCart(product)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2f6bff] px-3 py-2 text-xs font-medium text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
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
    </main>
  )
}

export default function ProductsCatalog({
  products,
}: {
  products: ProductDocument[]
}) {
  return (
    <Suspense
      fallback={
        <main className="flex-1 pt-24 pb-16">
          <div className="mx-auto max-w-7xl px-4 text-sm text-muted-foreground">
            Loading marketplace...
          </div>
        </main>
      }
    >
      <CatalogContent products={products} />
    </Suspense>
  )
}

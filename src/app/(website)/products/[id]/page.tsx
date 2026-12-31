import Link from "next/link"
import { ArrowLeft, MapPin, ShieldCheck, Store, Truck } from "lucide-react"

import { BuyProductActions } from "@/components/products/BuyProductActions"
import { ProductReviews } from "@/components/products/ProductReviews"
import type { ProductDocument } from "@/lib/product-options"

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const API_URL = process.env.NEXT_PUBLIC_API_URL

  const res = await fetch(`${API_URL}/products/${id}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    return (
      <main className="flex-1 pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link
            href="/products"
            className="mt-4 inline-flex items-center gap-2 text-sm text-[#6ea8ff] hover:underline"
          >
            <ArrowLeft className="size-4" />
            Back to shop
          </Link>
        </div>
      </main>
    )
  }

  const product = (await res.json()) as ProductDocument

  return (
    <main className="flex-1 pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to products
        </Link>

        <div className="grid gap-8 rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8 lg:grid-cols-2">
          {/* Image */}
          <div className="overflow-hidden rounded-xl border border-border bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.title}
              className="aspect-square size-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-[#2f6bff]/15 px-3 py-1 font-medium text-[#6ea8ff]">
                  {product.category}
                </span>
                {product.brand && (
                  <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                    Brand: {product.brand}
                  </span>
                )}
              </div>

              <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {product.title}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-[#6ea8ff]">
                  ${Number(product.price).toFixed(2)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-base text-muted-foreground line-through">
                    ${Number(product.originalPrice).toFixed(2)}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {product.description}
              </p>

              <div className="mt-6 grid gap-3 rounded-xl border border-border/70 bg-background/50 p-4 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Store className="size-4 text-[#2f6bff]" />
                  <span>Seller: {product.sellerName}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Truck className="size-4 text-[#2f6bff]" />
                  <span>{product.shippingType || "Standard Delivery"}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-4 text-[#2f6bff]" />
                  <span>Ships from: {product.location || "Dhaka"}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <ShieldCheck className="size-4 text-[#2f6bff]" />
                  <span>BecheDaw Buyer Protection</span>
                </div>
              </div>
            </div>

            <BuyProductActions product={product} />
          </div>
        </div>

        <ProductReviews
          productId={product._id}
          initialAvg={product.ratingAvg}
          initialCount={product.reviewCount}
        />
      </div>
    </main>
  )
}

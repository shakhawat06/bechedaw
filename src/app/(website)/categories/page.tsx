import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Dumbbell,
  Home,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
} from "lucide-react"

import { PRODUCT_CATEGORIES, type ProductDocument } from "@/lib/product-options"

const CATEGORY_META: Record<
  string,
  { description: string; icon: typeof Cpu }
> = {
  Electronics: {
    description: "Laptops, audio gear, TVs, cameras, and smart home tech.",
    icon: Cpu,
  },
  Fashion: {
    description: "Men's & women's apparel, footwear, watches, and bags.",
    icon: Shirt,
  },
  "Home & Living": {
    description: "Furniture, kitchenware, lighting, and home decor.",
    icon: Home,
  },
  "Beauty & Health": {
    description: "Skincare, personal care, fragrances, and wellness.",
    icon: Sparkles,
  },
  "Sports & Outdoors": {
    description: "Fitness gear, cycling, camping, and outdoor essentials.",
    icon: Dumbbell,
  },
  Groceries: {
    description: "Pantry staples, snacks, beverages, and daily needs.",
    icon: ShoppingBasket,
  },
  "Books & Stationery": {
    description: "Books, notebooks, office supplies, and art tools.",
    icon: BookOpen,
  },
  Gadgets: {
    description: "Phones, smartwatches, power banks, and accessories.",
    icon: Smartphone,
  },
}

async function getApprovedProducts(): Promise<ProductDocument[]> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL
  if (!API_URL) return []
  try {
    const res = await fetch(`${API_URL}/products`, { cache: "no-store" })
    if (!res.ok) return []
    const data = (await res.json()) as ProductDocument[]
    if (!Array.isArray(data)) return []
    return data.filter(
      (p) => p.approvalStatus === "approved" && p.isAvailable !== false
    )
  } catch {
    return []
  }
}

export default async function CategoriesPage() {
  const products = await getApprovedProducts()

  const counts = PRODUCT_CATEGORIES.reduce<Record<string, number>>((acc, cat) => {
    acc[cat] = products.filter((p) => p.category === cat).length
    return acc
  }, {})

  return (
    <main className="flex-1 pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-6">
          <p className="text-xs font-semibold tracking-widest text-[#2f6bff] uppercase">
            Bechedaw.com Marketplace
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            All Categories
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore {PRODUCT_CATEGORIES.length} categories across {products.length} live
            listings.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category] ?? {
              description: "Explore products in this category.",
              icon: Smartphone,
            }
            const Icon = meta.icon
            const count = counts[category] ?? 0

            return (
              <Link
                key={category}
                href={`/products?category=${encodeURIComponent(category)}`}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card/60 p-6 transition hover:border-[#2f6bff]/50 hover:bg-card"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-[#2f6bff]/15 text-[#6ea8ff]">
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                      {count} {count === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-semibold group-hover:text-[#6ea8ff]">
                    {category}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {meta.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6ea8ff]">
                  Browse {category}
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { PRODUCT_CATEGORIES } from "@/lib/product-options"

export function PopularCategories() {
  return (
    <section id="categories" className="scroll-mt-20 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#2f6bff] uppercase">
              Shop by Category
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything you need, all in one place
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6ea8ff] hover:underline"
          >
            Browse all products
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {PRODUCT_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="group flex items-center justify-between rounded-xl border border-border/70 bg-card/50 px-5 py-4 transition hover:border-[#2f6bff]/50 hover:bg-card"
            >
              <span className="font-medium group-hover:text-[#6ea8ff]">
                {category}
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-[#6ea8ff]" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

import { DarazHero } from "@/components/home/daraz-hero"
import { FlashSale } from "@/components/home/flash-sale"
import { PopularCategories } from "@/components/home/popular-categories"
import { JustForYou } from "@/components/home/just-for-you"
import type { ProductDocument } from "@/lib/product-options"

async function getProducts(): Promise<ProductDocument[]> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL
  if (!API_URL) return []
  try {
    const res = await fetch(`${API_URL}/products`, { cache: "no-store" })
    if (!res.ok) return []
    const data = await res.json()
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export default async function Home() {
  const products = await getProducts()

  return (
    <main className="flex-1 pt-16">
      <DarazHero />
      <FlashSale products={products} />
      <PopularCategories />
      <JustForYou products={products} />
    </main>
  )
}

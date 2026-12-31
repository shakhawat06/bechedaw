"use client"

import Link from "next/link"
import {
  BookOpen,
  Cpu,
  Dumbbell,
  Home,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
} from "lucide-react"

const FEATURED_TILES = [
  {
    name: "Electronics",
    tag: "Up to 30% off",
    icon: Cpu,
    accent: "from-[#2f6bff]/25 to-[#0a1f44]/10 text-[#6ea8ff]",
  },
  {
    name: "Fashion",
    tag: "Trending styles",
    icon: Shirt,
    accent: "from-pink-500/20 to-rose-500/10 text-pink-400",
  },
  {
    name: "Gadgets",
    tag: "Smart accessories",
    icon: Smartphone,
    accent: "from-blue-500/20 to-indigo-500/10 text-blue-400",
  },
  {
    name: "Home & Living",
    tag: "Everyday essentials",
    icon: Home,
    accent: "from-emerald-500/20 to-teal-500/10 text-emerald-400",
  },
  {
    name: "Beauty & Health",
    tag: "Top rated",
    icon: Sparkles,
    accent: "from-purple-500/20 to-fuchsia-500/10 text-purple-400",
  },
  {
    name: "Sports & Outdoors",
    tag: "Gear & fitness",
    icon: Dumbbell,
    accent: "from-amber-500/20 to-orange-500/10 text-amber-400",
  },
  {
    name: "Groceries",
    tag: "Fresh daily",
    icon: ShoppingBasket,
    accent: "from-lime-500/20 to-green-500/10 text-lime-400",
  },
  {
    name: "Books & Stationery",
    tag: "Study & office",
    icon: BookOpen,
    accent: "from-cyan-500/20 to-sky-500/10 text-cyan-400",
  },
]

export function CategorySlider() {
  return (
    <div className="rounded-2xl border border-border/80 bg-card/70 p-5 shadow-2xl backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#6ea8ff] uppercase">
            Marketplace Categories
          </p>
          <h2 className="text-lg font-semibold">Explore what&apos;s trending</h2>
        </div>
        <Link
          href="/products"
          className="text-xs font-medium text-[#6ea8ff] hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
        {FEATURED_TILES.map(({ name, tag, icon: Icon, accent }) => (
          <Link
            key={name}
            href={`/products?category=${encodeURIComponent(name)}`}
            className="group flex items-center gap-3 rounded-xl border border-border/60 bg-background/60 p-3 transition hover:border-[#2f6bff]/50 hover:bg-muted/60"
          >
            <span
              className={`flex size-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br ${accent}`}
            >
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium group-hover:text-[#6ea8ff]">
                {name}
              </p>
              <p className="truncate text-xs text-muted-foreground">{tag}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

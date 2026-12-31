"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Dumbbell,
  Flame,
  Home,
  ShieldCheck,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Zap,
} from "lucide-react"

import { PRODUCT_CATEGORIES } from "@/lib/product-options"

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  Electronics: Cpu,
  Fashion: Shirt,
  "Home & Living": Home,
  "Beauty & Health": Sparkles,
  "Sports & Outdoors": Dumbbell,
  Groceries: ShoppingBasket,
  "Books & Stationery": BookOpen,
  Gadgets: Smartphone,
}

const BANNERS = [
  {
    badge: "MEGA FLASH SALE",
    title: "Up to 50% Off Top Electronics & Gadgets",
    subtitle: "Limited-time deals from verified BecheDaw sellers. Grab yours before stock runs out!",
    cta: "Shop Flash Deals",
    href: "/products?category=Electronics",
    gradient: "from-[#2f6bff] via-[#0a1f44] to-[#061530]",
  },
  {
    badge: "FASHION WEEK",
    title: "Fresh Arrivals in Men & Women Fashion",
    subtitle: "Upgrade your wardrobe with trending styles and fast nationwide delivery.",
    cta: "Explore Fashion",
    href: "/products?category=Fashion",
    gradient: "from-[#be185d] via-[#9d174d] to-[#2e0718]",
  },
  {
    badge: "SELL ON BECHEDAW",
    title: "Open Your Online Store in Minutes",
    subtitle: "Reach thousands of buyers across Bangladesh with zero setup fees.",
    cta: "Become a Seller",
    href: "/signup",
    gradient: "from-[#1d4ed8] via-[#1e40af] to-[#091538]",
  },
]

const QUICK_PERKS = [
  { icon: Truck, label: "Fast Delivery" },
  { icon: ShieldCheck, label: "Buyer Protection" },
  { icon: Zap, label: "Flash Deals" },
  { icon: Store, label: "Verified Sellers" },
]

export function DarazHero() {
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % BANNERS.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const active = BANNERS[slide]

  return (
    <section className="border-b border-border bg-card/30 py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
          {/* Left Category Sidebar (Daraz style) */}
          <aside className="hidden rounded-xl border border-border bg-card/80 p-2 lg:block">
            <p className="px-3 py-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Categories
            </p>
            <ul className="space-y-0.5">
              {PRODUCT_CATEGORIES.map((category) => {
                const Icon = CATEGORY_ICONS[category] ?? Smartphone
                return (
                  <li key={category}>
                    <Link
                      href={`/products?category=${encodeURIComponent(category)}`}
                      className="group flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-[#2f6bff]/10 hover:text-[#6ea8ff]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="size-4 shrink-0 text-muted-foreground group-hover:text-[#2f6bff]" />
                        {category}
                      </span>
                      <ChevronRight className="size-3.5 opacity-0 transition group-hover:opacity-100" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </aside>

          {/* Main Banner Carousel */}
          <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-border sm:min-h-[340px]">
            <div
              className={`absolute inset-0 bg-linear-to-br ${active.gradient} transition-colors duration-500`}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -bottom-20 size-80 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative z-10 flex flex-1 flex-col justify-center p-6 sm:p-10 lg:p-12">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
                <Flame className="size-3.5 text-[#a5c8ff]" />
                {active.badge}
              </span>

              <h1 className="mt-4 max-w-xl text-2xl leading-tight font-bold tracking-tight text-white sm:text-4xl">
                {active.title}
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                {active.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={active.href}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-950 shadow-lg transition hover:bg-white/90"
                >
                  {active.cta}
                  <ChevronRight className="size-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex h-10 items-center rounded-lg border border-white/30 bg-black/20 px-5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/35"
                >
                  Browse All
                </Link>
              </div>
            </div>

            {/* Carousel Controls */}
            <button
              type="button"
              onClick={() =>
                setSlide((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)
              }
              aria-label="Previous banner"
              className="absolute top-1/2 left-3 z-20 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlide((prev) => (prev + 1) % BANNERS.length)}
              aria-label="Next banner"
              className="absolute top-1/2 right-3 z-20 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <ChevronRight className="size-4" />
            </button>

            {/* Dots */}
            <div className="relative z-10 flex items-center justify-center gap-2 pb-4">
              {BANNERS.map((b, idx) => (
                <button
                  key={b.badge}
                  type="button"
                  onClick={() => setSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === slide ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Daraz-style Service Perks Strip */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_PERKS.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2.5 rounded-xl border border-border/70 bg-card/60 px-4 py-3 text-xs font-medium text-foreground sm:text-sm"
            >
              <Icon className="size-4 shrink-0 text-[#2f6bff]" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

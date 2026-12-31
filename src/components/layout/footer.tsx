import Link from "next/link"
import { Mail, MapPin, Phone, ShoppingBag } from "lucide-react"

import { PRODUCT_CATEGORIES } from "@/lib/product-options"

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop All" },
  { href: "/cart", label: "Shopping Cart" },
  { href: "/about", label: "About BecheDaw" },
] as const

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "support@bechedaw.com",
    href: "mailto:support@bechedaw.com",
  },
  {
    icon: Phone,
    label: "+880 1700-000000",
    href: "tel:+8801700000000",
  },
  {
    icon: MapPin,
    label: "Dhaka, Bangladesh",
    href: undefined,
  },
] as const

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border/80 bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 size-112 -translate-x-1/2 rounded-full bg-[#2f6bff]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-bold tracking-tight"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/30 ring-1 ring-[#6ea8ff]/40">
                <ShoppingBag className="size-5" />
              </span>
              <span>
                Beche<span className="text-[#2f6bff]">Daw</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Bangladesh&apos;s multi-vendor marketplace where anyone can buy
              quality products and verified sellers can grow their online store.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold tracking-wide text-foreground">
              Quick links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition hover:text-[#6ea8ff]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-foreground">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat)}`}
                    className="text-muted-foreground transition hover:text-[#6ea8ff]"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-foreground">
              Customer Care
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {CONTACT_INFO.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-2.5 text-muted-foreground">
                  <Icon className="size-4 shrink-0 text-[#2f6bff]" />
                  {href ? (
                    <a href={href} className="transition hover:text-foreground">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} BecheDaw. All rights reserved.</p>
          <p>Shop smart. Sell fast. Powered by BecheDaw.</p>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Heart, Menu, Search, ShoppingBag, ShoppingCart, X } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import { UserMenu } from "@/components/layout/user-menu"
import { useCart } from "@/components/cart/cart-context"
import { useWishlist } from "@/components/cart/wishlist-context"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const

const authLinkClass =
  "inline-flex h-9 items-center justify-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"

const registerClass =
  "inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#0a1f44] via-[#1e4d91] to-[#2f6bff] px-4 text-sm font-medium text-white shadow-md shadow-[#2f6bff]/25 transition hover:brightness-110"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const pathname = usePathname()
  const router = useRouter()
  const { data: session, isPending } = useSession()
  const { itemCount } = useCart()
  const { count: wishlistCount } = useWishlist()

  function handleSearch(e: FormEvent) {
    e.preventDefault()
    const q = searchTerm.trim()
    setOpen(false)
    if (q) {
      router.push(`/products?search=${encodeURIComponent(q)}`)
    } else {
      router.push("/products")
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/30 ring-1 ring-[#6ea8ff]/40">
            <ShoppingBag className="size-5" />
          </span>
          <span>
            Beche<span className="text-[#2f6bff]">Daw</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                    active && "bg-[#2f6bff]/10 text-[#6ea8ff]",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Search bar (desktop) */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-xs flex-1 items-center md:flex"
        >
          <div className="relative w-full">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="h-9 w-full rounded-lg border border-input bg-card/70 pr-10 pl-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#2f6bff] focus:ring-2 focus:ring-[#2f6bff]/25"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-[#2f6bff]"
            >
              <Search className="size-4" />
            </button>
          </div>
        </form>

        {/* Wishlist, Cart & Auth */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative flex size-9 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-foreground transition hover:bg-muted"
          >
            <Heart className="size-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex min-w-4.5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex size-9 items-center justify-center rounded-lg border border-border/70 bg-card/60 text-foreground transition hover:bg-muted"
          >
            <ShoppingCart className="size-4" />
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex min-w-4.5 items-center justify-center rounded-full bg-[#2f6bff] px-1 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          <div className="hidden items-center gap-1.5 lg:flex">
            {isPending ? (
              <span
                aria-hidden
                className="size-9 animate-pulse rounded-full bg-muted"
              />
            ) : session ? (
              <UserMenu user={session.user} />
            ) : (
              <>
                <Link href="/signin" className={authLinkClass}>
                  Login
                </Link>
                <Link href="/signup" className={registerClass}>
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-9 items-center justify-center rounded-lg text-foreground transition hover:bg-muted lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background/95 px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <form onSubmit={handleSearch} className="mb-3">
            <div className="relative">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="h-10 w-full rounded-lg border border-input bg-card/70 pr-10 pl-3.5 text-sm text-foreground outline-none focus:border-[#2f6bff]"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground"
              >
                <Search className="size-4" />
              </button>
            </div>
          </form>

          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                      active && "bg-[#2f6bff]/10 text-[#6ea8ff]",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            {session ? (
              <UserMenu user={session.user} className="w-full justify-between" />
            ) : (
              <>
                <Link
                  href="/signin"
                  onClick={() => setOpen(false)}
                  className={cn(authLinkClass, "w-full border border-input")}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className={cn(registerClass, "w-full")}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

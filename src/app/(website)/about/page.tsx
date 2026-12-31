import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldCheck, ShoppingBag, Store, Truck } from "lucide-react"

const VALUES = [
  "Verified multi-vendor sellers with admin-reviewed product listings",
  "Secure online payments via Stripe Checkout and Cash on Delivery (COD)",
  "Real-time order tracking from seller confirmation to delivery",
  "Dedicated dashboards for Buyers, Sellers, and Platform Admins",
]

export default function AboutPage() {
  return (
    <main className="flex-1 pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border/80 bg-card/60 p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-widest text-[#2f6bff] uppercase">
            About Bechedaw.com
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Where buyers find deals and sellers grow their business
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            Bechedaw.com is a modern multi-vendor e-commerce marketplace built for Bangladesh.
            Whether you&apos;re shopping for electronics, fashion, and daily essentials or
            launching your own online store, Bechedaw.com connects buyers, sellers, and
            administrators on one unified platform.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border/60 bg-background/50 p-5">
              <ShoppingBag className="size-6 text-[#2f6bff]" />
              <h2 className="mt-3 font-semibold">For Buyers</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Browse curated listings, save to wishlist, add to cart, and pay via Stripe or
                Cash on Delivery.
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background/50 p-5">
              <Store className="size-6 text-[#2f6bff]" />
              <h2 className="mt-3 font-semibold">For Sellers</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Publish products in minutes, manage stock, and fulfill incoming orders from a
                dedicated seller hub.
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background/50 p-5">
              <ShieldCheck className="size-6 text-[#2f6bff]" />
              <h2 className="mt-3 font-semibold">Admin Control</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Full oversight of users, product approvals, order statuses, and verified
                transactions.
              </p>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
            {VALUES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#6ea8ff]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2f6bff] px-5 text-sm font-medium text-white transition hover:brightness-110"
            >
              Browse Listings
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/signup"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-input px-5 text-sm font-medium transition hover:bg-muted"
            >
              <Truck className="size-4" />
              Start Selling
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

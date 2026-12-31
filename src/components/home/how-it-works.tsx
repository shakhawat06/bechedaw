import { CreditCard, PackageCheck, Search, Store } from "lucide-react"

const STEPS = [
  {
    step: "01",
    title: "Browse & Compare",
    description:
      "Search thousands of products across electronics, fashion, home essentials, and more from verified sellers.",
    icon: Search,
  },
  {
    step: "02",
    title: "Add to Cart or Buy Now",
    description:
      "Order in seconds with your delivery address, or bundle multiple items in your shopping cart.",
    icon: PackageCheck,
  },
  {
    step: "03",
    title: "Secure Payment & Delivery",
    description:
      "Pay safely via Stripe Checkout and track your order from seller confirmation to doorstep delivery.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Sell Anything on BecheDaw",
    description:
      "Sign up as a seller to list your products, manage inventory, and fulfill customer orders from one dashboard.",
    icon: Store,
  },
]

export function HowItWorks() {
  return (
    <section className="border-b border-border bg-card/30 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#2f6bff] uppercase">
            How BecheDaw Works
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Built for effortless shopping and selling
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ step, title, description, icon: Icon }) => (
            <div
              key={step}
              className="rounded-2xl border border-border/70 bg-card/60 p-6 transition hover:border-[#2f6bff]/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#2f6bff]/15 text-[#6ea8ff]">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  {step}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

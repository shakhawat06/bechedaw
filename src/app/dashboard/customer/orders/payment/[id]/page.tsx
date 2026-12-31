import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PaymentCheckout } from "./payment-checkout"

export default async function OrderPaymentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ canceled?: string }>
}) {
  const { id } = await params
  const { canceled } = await searchParams
  const API_URL = process.env.NEXT_PUBLIC_API_URL

  const res = await fetch(`${API_URL}/orders/${id}`, { cache: "no-store" })
  if (!res.ok) {
    return (
      <div className="rounded-xl border border-border bg-card/60 p-8 text-center">
        <p className="text-muted-foreground">Order not found.</p>
        <Link
          href="/dashboard/customer/orders"
          className="mt-4 inline-flex items-center gap-1.5 text-sm text-[#6ea8ff] hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to orders
        </Link>
      </div>
    )
  }

  const order = await res.json()

  return (
    <div className="max-w-xl space-y-6">
      <Link
        href="/dashboard/customer/orders"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to orders
      </Link>

      <PaymentCheckout order={order} canceled={canceled === "1"} />
    </div>
  )
}

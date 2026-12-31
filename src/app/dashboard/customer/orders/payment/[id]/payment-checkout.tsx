"use client"

import { useState } from "react"
import { CreditCard, Loader2, ShieldCheck } from "lucide-react"
import { toast } from "@/components/ui/toast"

type Order = {
  _id: string
  title: string
  price: number
  quantity?: number
  totalPrice?: number
  paymentStatus?: string
  status: string
}

export function PaymentCheckout({
  order,
  canceled,
}: {
  order: Order
  canceled: boolean
}) {
  const [loading, setLoading] = useState(false)
  const amount = Number(order.totalPrice ?? order.price ?? 0)
  const isPaid = order.paymentStatus === "paid" || order.status === "completed"

  async function handlePay() {
    setLoading(true)
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const res = await fetch(`${API_URL}/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: order._id }),
      })
      const data = await res.json()
      if (!res.ok || !data.url) {
        toast.add({
          type: "error",
          description: data.message || "Could not start Stripe checkout.",
        })
        return
      }
      window.location.href = data.url
    } catch {
      toast.add({
        type: "error",
        description: "Network error starting payment.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card/70 p-6">
      <h2 className="text-xl font-semibold">Complete Order Payment</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        You will be redirected to Stripe Checkout to pay securely.
      </p>

      {canceled && (
        <div className="mt-4 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-300">
          Payment was canceled. You can try again below.
        </div>
      )}

      <div className="mt-6 space-y-2 rounded-xl border border-border bg-background/50 p-4 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Item</span>
          <span className="font-medium">{order.title}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Quantity</span>
          <span>{order.quantity ?? 1}</span>
        </div>
        <div className="flex justify-between border-t border-border pt-2 text-base font-bold">
          <span>Total Amount</span>
          <span className="text-[#6ea8ff]">${amount.toFixed(2)} USD</span>
        </div>
      </div>

      {isPaid ? (
        <div className="mt-6 rounded-lg bg-emerald-500/15 p-3 text-center text-sm font-medium text-emerald-400">
          This order has already been paid.
        </div>
      ) : (
        <button
          type="button"
          disabled={loading}
          onClick={handlePay}
          className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#0a1f44] via-[#2f6bff] to-[#2f6bff] text-sm font-semibold text-white shadow-lg shadow-[#2f6bff]/25 transition hover:brightness-110 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Redirecting to Stripe...
            </>
          ) : (
            <>
              <CreditCard className="size-4" />
              Pay ${amount.toFixed(2)} with Stripe
            </>
          )}
        </button>
      )}

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-4 text-[#2f6bff]" />
        Secured by Stripe & BecheDaw Buyer Protection
      </p>
    </div>
  )
}

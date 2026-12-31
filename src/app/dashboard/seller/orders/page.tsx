"use client"

import { useEffect, useState } from "react"
import { Check, X } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import { toast } from "@/components/ui/toast"

type OrderItem = {
  _id: string
  title: string
  quantity?: number
  totalPrice?: number
  price: number
  buyerName?: string
  buyerEmail: string
  shippingAddress?: string
  phone?: string
  status: string
}

export default function SellerPendingOrdersPage() {
  const { data: session } = useSession()
  const email = session?.user?.email
  const [orders, setOrders] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!email) return
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/seller-orders/${encodeURIComponent(email)}?status=pending`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data)
      })
      .finally(() => setLoading(false))
  }, [email])

  async function updateStatus(id: string, status: "processing" | "cancelled") {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setOrders((prev) => prev.filter((o) => o._id !== id))
      toast.add({
        type: "success",
        description:
          status === "processing" ? "Order accepted for processing." : "Order cancelled.",
      })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Incoming Orders</h2>
        <p className="text-sm text-muted-foreground">
          Accept new buyer orders to start packing and shipping.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No pending orders right now.
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div
              key={o._id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-semibold">{o.title}</h3>
                <p className="text-xs text-muted-foreground">
                  Qty: {o.quantity ?? 1} · Total: $
                  {Number(o.totalPrice ?? o.price).toFixed(2)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Buyer: {o.buyerName || o.buyerEmail} · {o.phone || "No phone"}
                </p>
                {o.shippingAddress && (
                  <p className="text-xs text-muted-foreground">
                    Address: {o.shippingAddress}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateStatus(o._id, "processing")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2f6bff] px-3.5 py-2 text-xs font-medium text-white hover:brightness-110"
                >
                  <Check className="size-3.5" />
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(o._id, "cancelled")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/40 px-3.5 py-2 text-xs font-medium text-destructive hover:bg-destructive/10"
                >
                  <X className="size-3.5" />
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

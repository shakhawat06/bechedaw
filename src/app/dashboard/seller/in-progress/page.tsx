"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, Truck } from "lucide-react"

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
  status: string
}

export default function SellerInProgressPage() {
  const { data: session } = useSession()
  const email = session?.user?.email
  const [orders, setOrders] = useState<OrderItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!email) return
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/seller-orders/${encodeURIComponent(email)}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setOrders(
            data.filter((o) => o.status === "processing" || o.status === "shipped")
          )
        }
      })
      .finally(() => setLoading(false))
  }, [email])

  async function updateStatus(id: string, status: "shipped" | "delivered") {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setOrders((prev) =>
        status === "delivered"
          ? prev.filter((o) => o._id !== id)
          : prev.map((o) => (o._id === id ? { ...o, status } : o))
      )
      toast.add({
        type: "success",
        description: `Order marked as ${status}.`,
      })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Active Shipments</h2>
        <p className="text-sm text-muted-foreground">
          Update shipping progress for accepted orders.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading shipments...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No active shipments right now.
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
                  {Number(o.totalPrice ?? o.price).toFixed(2)} · Status:{" "}
                  <span className="font-medium capitalize text-[#6ea8ff]">
                    {o.status}
                  </span>
                </p>
                {o.shippingAddress && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Ship to: {o.shippingAddress}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                {o.status === "processing" && (
                  <button
                    type="button"
                    onClick={() => updateStatus(o._id, "shipped")}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#2f6bff] px-3.5 py-2 text-xs font-medium text-white hover:brightness-110"
                  >
                    <Truck className="size-3.5" />
                    Mark Shipped
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => updateStatus(o._id, "delivered")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 px-3.5 py-2 text-xs font-medium text-emerald-400 hover:bg-emerald-500/10"
                >
                  <CheckCircle2 className="size-3.5" />
                  Mark Delivered
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { toast } from "@/components/ui/toast"

type AdminOrder = {
  _id: string
  title: string
  quantity?: number
  totalPrice?: number
  price: number
  buyerEmail: string
  sellerEmail: string
  status: string
  paymentStatus?: string
}

const ORDER_STATUSES = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "completed",
  "cancelled",
]

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/orders`, { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data)
      })
      .finally(() => setLoading(false))
  }, [])

  async function handleStatusChange(id: string, status: string) {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)))
      toast.add({ type: "success", description: `Order updated to ${status}.` })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">All Orders</h2>
        <p className="text-sm text-muted-foreground">
          Monitor and manage every order across BecheDaw.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No orders yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card/60">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3 font-medium">
                    {o.title} (×{o.quantity ?? 1})
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{o.buyerEmail}</td>
                  <td className="px-4 py-3 text-muted-foreground">{o.sellerEmail}</td>
                  <td className="px-4 py-3 font-semibold text-[#6ea8ff]">
                    ${Number(o.totalPrice ?? o.price).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 capitalize">
                    {o.paymentStatus || "unpaid"}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o._id, e.target.value)}
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs capitalize outline-none focus:border-[#2f6bff]"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

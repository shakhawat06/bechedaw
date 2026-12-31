"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CreditCard, Trash2 } from "lucide-react"
import { toast } from "@/components/ui/toast"

export type CustomerOrder = {
  _id: string
  productId: string
  title: string
  price: number
  quantity?: number
  totalPrice?: number
  image?: string
  sellerEmail: string
  shippingAddress?: string
  status: string
  paymentStatus?: string
}

export function CustomerOrders({ orders: initial }: { orders: CustomerOrder[] }) {
  const [orders, setOrders] = useState(initial)
  const router = useRouter()

  async function handleCancel(id: string) {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/orders/${id}`, { method: "DELETE" })
    if (res.ok) {
      setOrders((prev) => prev.filter((o) => o._id !== id))
      toast.add({ type: "success", description: "Order cancelled." })
      router.refresh()
    } else {
      toast.add({ type: "error", description: "Failed to cancel order." })
    }
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card/60 p-8 text-center">
        <p className="text-muted-foreground">You haven&apos;t placed any orders yet.</p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white"
        >
          Shop now
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const total = Number(order.totalPrice ?? order.price ?? 0)
        const isPaid = order.paymentStatus === "paid" || order.status === "completed"
        const isCod = order.paymentStatus === "cod"

        return (
          <div
            key={order._id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-4">
              {order.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={order.image}
                  alt={order.title}
                  className="size-16 shrink-0 rounded-lg object-cover"
                />
              )}
              <div>
                <h3 className="font-semibold">{order.title}</h3>
                <p className="text-xs text-muted-foreground">
                  Qty: {order.quantity ?? 1} · Total:{" "}
                  <span className="font-semibold text-[#6ea8ff]">
                    ${total.toFixed(2)}
                  </span>
                </p>
                {order.shippingAddress && (
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Ship to: {order.shippingAddress}
                  </p>
                )}
                <div className="mt-1.5 flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded-full bg-muted px-2.5 py-0.5 font-medium capitalize">
                    Order: {order.status}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-medium capitalize ${
                      isPaid
                        ? "bg-emerald-500/15 text-emerald-400"
                        : isCod
                          ? "bg-blue-500/15 text-blue-400"
                          : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {isPaid ? "Paid" : isCod ? "Cash on Delivery" : "Unpaid"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!isPaid && !isCod && order.status !== "cancelled" && (
                <Link
                  href={`/dashboard/customer/orders/payment/${order._id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2f6bff] px-3.5 py-2 text-xs font-medium text-white hover:brightness-110"
                >
                  <CreditCard className="size-3.5" />
                  Pay Now
                </Link>
              )}
              {order.status === "pending" && !isPaid && (
                <button
                  type="button"
                  onClick={() => handleCancel(order._id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-destructive/40 px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="size-3.5" />
                  Cancel
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

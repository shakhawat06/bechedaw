"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, CreditCard, PackageCheck, ShoppingBag, Truck } from "lucide-react"
import { useSession } from "@/lib/auth-client"

type OrderSummary = {
  _id: string
  title: string
  price: number
  quantity?: number
  totalPrice?: number
  status: string
  paymentStatus?: string
}

export default function CustomerOverviewPage() {
  const { data: session } = useSession()
  const email = session?.user?.email
  const [orders, setOrders] = useState<OrderSummary[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!email) return
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/my-orders/${encodeURIComponent(email)}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data)
      })
      .finally(() => setLoading(false))
  }, [email])

  const totalOrders = orders.length
  const activeOrders = orders.filter((o) =>
    ["pending", "processing", "shipped"].includes(o.status)
  ).length
  const totalSpent = orders
    .filter((o) => o.paymentStatus === "paid" || o.status === "completed")
    .reduce((sum, o) => sum + Number(o.totalPrice ?? o.price ?? 0), 0)

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Total Orders</span>
            <ShoppingBag className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">{loading ? "…" : totalOrders}</p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Active Deliveries</span>
            <Truck className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">{loading ? "…" : activeOrders}</p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Total Paid</span>
            <CreditCard className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">
            {loading ? "…" : `$${totalSpent.toFixed(2)}`}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
        >
          Browse Marketplace
          <ArrowRight className="size-4" />
        </Link>
        <Link
          href="/dashboard/customer/orders"
          className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          <PackageCheck className="size-4" />
          View My Orders
        </Link>
      </div>
    </div>
  )
}

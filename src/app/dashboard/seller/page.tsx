"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Inbox, Package, PlusCircle, Truck } from "lucide-react"
import { useSession } from "@/lib/auth-client"

export default function SellerOverviewPage() {
  const { data: session } = useSession()
  const email = session?.user?.email

  const [stats, setStats] = useState({
    products: 0,
    pendingOrders: 0,
    activeShipments: 0,
    revenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!email) return
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    Promise.all([
      fetch(`${API_URL}/products?sellerEmail=${encodeURIComponent(email)}`).then((r) =>
        r.json()
      ),
      fetch(`${API_URL}/seller-orders/${encodeURIComponent(email)}`).then((r) =>
        r.json()
      ),
    ])
      .then(([products, orders]) => {
        const productList = Array.isArray(products) ? products : []
        const orderList = Array.isArray(orders) ? orders : []
        setStats({
          products: productList.length,
          pendingOrders: orderList.filter((o) => o.status === "pending").length,
          activeShipments: orderList.filter((o) =>
            ["processing", "shipped"].includes(o.status)
          ).length,
          revenue: orderList
            .filter((o) => o.paymentStatus === "paid" || o.status === "delivered")
            .reduce((sum, o) => sum + Number(o.totalPrice ?? o.price ?? 0), 0),
        })
      })
      .finally(() => setLoading(false))
  }, [email])

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">My Products</span>
            <Package className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">{loading ? "…" : stats.products}</p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Pending Orders</span>
            <Inbox className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">
            {loading ? "…" : stats.pendingOrders}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Active Shipments</span>
            <Truck className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">
            {loading ? "…" : stats.activeShipments}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Revenue</span>
            <span className="text-xs font-bold text-[#2f6bff]">USD</span>
          </div>
          <p className="mt-2 text-2xl font-bold">
            {loading ? "…" : `$${stats.revenue.toFixed(2)}`}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/dashboard/seller/add-product"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
        >
          <PlusCircle className="size-4" />
          Add New Product
        </Link>
        <Link
          href="/dashboard/seller/orders"
          className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          Manage Orders
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  )
}

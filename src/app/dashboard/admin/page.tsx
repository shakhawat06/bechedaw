"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, PackageCheck, Receipt, ShoppingBag, Users } from "lucide-react"

export default function AdminOverviewPage() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    pendingProducts: 0,
    orders: 0,
    revenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    Promise.all([
      fetch(`${API_URL}/users`, { cache: "no-store" }).then((r) => r.json()),
      fetch(`${API_URL}/products`, { cache: "no-store" }).then((r) => r.json()),
      fetch(`${API_URL}/orders`, { cache: "no-store" }).then((r) => r.json()),
      fetch(`${API_URL}/payments`, { cache: "no-store" }).then((r) => r.json()),
    ])
      .then(([users, products, orders, payments]) => {
        const productList = Array.isArray(products) ? products : []
        const paymentList = Array.isArray(payments) ? payments : []
        setStats({
          users: Array.isArray(users) ? users.length : 0,
          products: productList.length,
          pendingProducts: productList.filter((p) => p.approvalStatus === "pending")
            .length,
          orders: Array.isArray(orders) ? orders.length : 0,
          revenue: paymentList.reduce((sum, p) => sum + Number(p.amount ?? 0), 0),
        })
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Total Users</span>
            <Users className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">{loading ? "…" : stats.users}</p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Products</span>
            <ShoppingBag className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">{loading ? "…" : stats.products}</p>
          {!loading && stats.pendingProducts > 0 && (
            <p className="mt-1 text-xs text-amber-400">
              {stats.pendingProducts} awaiting approval
            </p>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Total Orders</span>
            <PackageCheck className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">{loading ? "…" : stats.orders}</p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 p-5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium uppercase">Total Revenue</span>
            <Receipt className="size-4 text-[#2f6bff]" />
          </div>
          <p className="mt-2 text-2xl font-bold">
            {loading ? "…" : `$${stats.revenue.toFixed(2)}`}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/dashboard/admin/products"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
        >
          Review Products
          <ArrowRight className="size-4" />
        </Link>
        <Link
          href="/dashboard/admin/orders"
          className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          Manage Orders
        </Link>
        <Link
          href="/dashboard/admin/users"
          className="inline-flex items-center gap-2 rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          Manage Users
        </Link>
      </div>
    </div>
  )
}

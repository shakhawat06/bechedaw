import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { CustomerOrders } from "@/components/dashboard/CustomerOrders"

export default async function CustomerOrdersPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const email = session?.user?.email
  const API_URL = process.env.NEXT_PUBLIC_API_URL

  const res = await fetch(`${API_URL}/my-orders/${encodeURIComponent(email || "")}`, {
    cache: "no-store",
  })
  const orders = res.ok ? await res.json() : []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">My Orders</h2>
        <p className="text-sm text-muted-foreground">
          Track your purchases and complete pending payments.
        </p>
      </div>
      <CustomerOrders orders={orders} />
    </div>
  )
}

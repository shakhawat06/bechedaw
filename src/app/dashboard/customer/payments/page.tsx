import { headers } from "next/headers"
import { auth } from "@/lib/auth"

type Payment = {
  _id: string
  title: string
  quantity?: number
  amount: number
  currency: string
  method: string
  status: string
  paidAt: string
}

export default async function CustomerPaymentsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const email = session?.user?.email || ""
  const API_URL = process.env.NEXT_PUBLIC_API_URL

  const res = await fetch(`${API_URL}/payments/${encodeURIComponent(email)}`, {
    cache: "no-store",
  })
  const payments: Payment[] = res.ok ? await res.json() : []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Payment History</h2>
        <p className="text-sm text-muted-foreground">
          All completed Stripe payments for your BecheDaw orders.
        </p>
      </div>

      {payments.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No payments recorded yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card/60">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Paid At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {payments.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-3 font-medium">{p.title}</td>
                  <td className="px-4 py-3">{p.quantity ?? 1}</td>
                  <td className="px-4 py-3 font-semibold text-[#6ea8ff]">
                    ${Number(p.amount).toFixed(2)} {p.currency}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400 capitalize">
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(p.paidAt).toLocaleDateString()}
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

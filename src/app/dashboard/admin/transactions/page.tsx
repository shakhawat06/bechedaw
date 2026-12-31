type Transaction = {
  _id: string
  title: string
  quantity?: number
  amount: number
  currency: string
  buyerEmail: string
  sellerEmail: string
  status: string
  paidAt: string
}

export default async function AdminTransactionsPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments`, {
    cache: "no-store",
  })
  const transactions: Transaction[] = res.ok ? await res.json() : []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Transactions</h2>
        <p className="text-sm text-muted-foreground">
          All verified Stripe payments across BecheDaw.
        </p>
      </div>

      {transactions.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No transactions recorded yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card/60">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Seller</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {transactions.map((t) => (
                <tr key={t._id}>
                  <td className="px-4 py-3 font-medium">
                    {t.title} (×{t.quantity ?? 1})
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{t.buyerEmail}</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.sellerEmail}</td>
                  <td className="px-4 py-3 font-semibold text-[#6ea8ff]">
                    ${Number(t.amount).toFixed(2)} {t.currency}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(t.paidAt).toLocaleDateString()}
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

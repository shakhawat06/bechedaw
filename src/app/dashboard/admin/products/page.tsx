"use client"

import { useEffect, useState } from "react"
import { Check, Trash2, X } from "lucide-react"

import type { ProductDocument } from "@/lib/product-options"
import { toast } from "@/components/ui/toast"

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ProductDocument[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/products`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data)
      })
      .finally(() => setLoading(false))
  }, [])

  async function updateApproval(id: string, approvalStatus: "approved" | "rejected") {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approvalStatus }),
    })
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? { ...p, approvalStatus } : p))
      )
      toast.add({
        type: "success",
        description: `Product ${approvalStatus}.`,
      })
    }
  }

  async function handleDelete(id: string) {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/products/${id}`, { method: "DELETE" })
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p._id !== id))
      toast.add({ type: "success", description: "Product removed." })
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Manage Products</h2>
        <p className="text-sm text-muted-foreground">
          Approve, reject, or remove seller listings across BecheDaw.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading products...</p>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          No products found.
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((p) => (
            <div
              key={p._id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  className="size-16 shrink-0 rounded-lg object-cover"
                />
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    {p.category} · ${Number(p.price).toFixed(2)} · Seller:{" "}
                    {p.sellerName} ({p.sellerEmail})
                  </p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                      p.approvalStatus === "approved"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : p.approvalStatus === "rejected"
                          ? "bg-destructive/15 text-destructive"
                          : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {p.approvalStatus}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {p.approvalStatus !== "approved" && (
                  <button
                    type="button"
                    onClick={() => updateApproval(p._id, "approved")}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-500"
                  >
                    <Check className="size-3.5" />
                    Approve
                  </button>
                )}
                {p.approvalStatus !== "rejected" && (
                  <button
                    type="button"
                    onClick={() => updateApproval(p._id, "rejected")}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 px-3 py-1.5 text-xs font-medium text-amber-400 hover:bg-amber-500/10"
                  >
                    <X className="size-3.5" />
                    Reject
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(p._id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-destructive/40 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="size-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

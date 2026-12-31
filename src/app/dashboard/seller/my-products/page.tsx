"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Edit, PlusCircle, Trash2 } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import type { ProductDocument } from "@/lib/product-options"
import { toast } from "@/components/ui/toast"

export default function SellerMyProductsPage() {
  const { data: session } = useSession()
  const email = session?.user?.email
  const [products, setProducts] = useState<ProductDocument[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!email) return
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/products?sellerEmail=${encodeURIComponent(email)}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data)
      })
      .finally(() => setLoading(false))
  }, [email])

  async function handleToggleAvailable(product: ProductDocument) {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const nextVal = !product.isAvailable
    const res = await fetch(`${API_URL}/products/${product._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAvailable: nextVal }),
    })
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p._id === product._id ? { ...p, isAvailable: nextVal } : p))
      )
      toast.add({
        type: "success",
        description: nextVal ? "Product marked active." : "Product paused.",
      })
    }
  }

  async function handleDelete(id: string) {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/products/${id}`, { method: "DELETE" })
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p._id !== id))
      toast.add({ type: "success", description: "Product deleted." })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold">My Products</h2>
          <p className="text-sm text-muted-foreground">
            Manage your product catalog, stock, and availability.
          </p>
        </div>
        <Link
          href="/dashboard/seller/add-product"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white hover:brightness-110"
        >
          <PlusCircle className="size-4" />
          Add Product
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading your products...</p>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
          You haven&apos;t listed any products yet.
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product._id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card/60 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="size-16 shrink-0 rounded-lg object-cover"
                />
                <div>
                  <h3 className="font-semibold">{product.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    {product.category} · ${Number(product.price).toFixed(2)} · Stock:{" "}
                    {product.stock}
                  </p>
                  <div className="mt-1.5 flex gap-2 text-[11px]">
                    <span className="rounded-full bg-muted px-2.5 py-0.5 capitalize">
                      {product.approvalStatus}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 ${
                        product.isAvailable
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-zinc-500/20 text-zinc-400"
                      }`}
                    >
                      {product.isAvailable ? "Active" : "Paused"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleAvailable(product)}
                  className="rounded-lg border border-input px-3 py-1.5 text-xs font-medium hover:bg-muted"
                >
                  {product.isAvailable ? "Pause" : "Activate"}
                </button>
                <Link
                  href={`/dashboard/seller/my-products/edit/${product._id}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-input px-3 py-1.5 text-xs font-medium hover:bg-muted"
                >
                  <Edit className="size-3.5" />
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(product._id)}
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

"use client"

import { use, useEffect, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Save } from "lucide-react"

import {
  PRODUCT_CATEGORIES,
  SHIPPING_TYPES,
  type ProductDocument,
} from "@/lib/product-options"
import { toast } from "@/components/ui/toast"

const inputClass =
  "h-10 w-full rounded-lg border border-input bg-background/60 px-3 text-sm text-foreground outline-none transition focus:border-[#2f6bff]"

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const [product, setProduct] = useState<ProductDocument | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/products/${id}`)
      .then((r) => r.json())
      .then((data) => setProduct(data))
      .finally(() => setLoading(false))
  }, [id])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!product) return
    const form = new FormData(e.currentTarget)

    setSaving(true)
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: String(form.get("title") ?? "").trim(),
          category: String(form.get("category") ?? product.category),
          brand: String(form.get("brand") ?? "").trim(),
          price: Number(form.get("price") ?? product.price),
          originalPrice: form.get("originalPrice")
            ? Number(form.get("originalPrice"))
            : null,
          stock: Number(form.get("stock") ?? product.stock),
          shippingType: String(form.get("shippingType") ?? product.shippingType),
          location: String(form.get("location") ?? product.location).trim(),
          image: String(form.get("image") ?? product.image).trim(),
          description: String(form.get("description") ?? product.description).trim(),
        }),
      })
      if (res.ok) {
        toast.add({ type: "success", description: "Product updated." })
        router.push("/dashboard/seller/my-products")
      } else {
        toast.add({ type: "error", description: "Failed to update product." })
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-sm text-muted-foreground">Loading product...</p>
  if (!product) return <p className="text-sm text-destructive">Product not found.</p>

  return (
    <div className="max-w-2xl rounded-2xl border border-border bg-card/60 p-6">
      <h2 className="text-xl font-semibold">Edit Product</h2>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium">Title</label>
          <input name="title" defaultValue={product.title} required className={inputClass} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Category</label>
            <select name="category" defaultValue={product.category} className={inputClass}>
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Brand</label>
            <input name="brand" defaultValue={product.brand ?? ""} className={inputClass} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium">Price (USD)</label>
            <input
              name="price"
              type="number"
              step="0.01"
              defaultValue={product.price}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Original Price</label>
            <input
              name="originalPrice"
              type="number"
              step="0.01"
              defaultValue={product.originalPrice ?? ""}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Stock</label>
            <input
              name="stock"
              type="number"
              defaultValue={product.stock}
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Shipping</label>
            <select
              name="shippingType"
              defaultValue={product.shippingType}
              className={inputClass}
            >
              {SHIPPING_TYPES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Location</label>
            <input name="location" defaultValue={product.location} className={inputClass} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Image URL</label>
          <input name="image" defaultValue={product.image} required className={inputClass} />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Description</label>
          <textarea
            name="description"
            rows={4}
            defaultValue={product.description}
            required
            className="w-full rounded-lg border border-input bg-background/60 p-3 text-sm outline-none focus:border-[#2f6bff]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2f6bff] px-5 text-sm font-medium text-white hover:brightness-110 disabled:opacity-50"
        >
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          Save Changes
        </button>
      </form>
    </div>
  )
}

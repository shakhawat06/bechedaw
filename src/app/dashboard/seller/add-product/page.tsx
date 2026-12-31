"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Loader2, PlusCircle, UploadCloud } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import { PRODUCT_CATEGORIES, SHIPPING_TYPES } from "@/lib/product-options"
import { toast } from "@/components/ui/toast"

const inputClass =
  "h-10 w-full rounded-lg border border-input bg-background/60 px-3 text-sm text-foreground outline-none transition focus:border-[#2f6bff]"

export default function AddProductPage() {
  const { data: session } = useSession()
  const router = useRouter()

  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [imageUrl, setImageUrl] = useState("")

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY
    if (!key) {
      toast.add({
        type: "error",
        description: "ImgBB API key missing; paste an image URL instead.",
      })
      return
    }
    setUploading(true)
    try {
      const body = new FormData()
      body.append("image", file)
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, {
        method: "POST",
        body,
      })
      const data = await res.json()
      if (data?.success && data.data?.url) {
        setImageUrl(data.data.url)
        toast.add({ type: "success", description: "Image uploaded." })
      } else {
        toast.add({ type: "error", description: "Image upload failed." })
      }
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!session?.user?.email) return

    const form = new FormData(e.currentTarget)
    const payload = {
      title: String(form.get("title") ?? "").trim(),
      category: String(form.get("category") ?? PRODUCT_CATEGORIES[0]),
      brand: String(form.get("brand") ?? "").trim(),
      price: Number(form.get("price") ?? 0),
      originalPrice: form.get("originalPrice")
        ? Number(form.get("originalPrice"))
        : null,
      stock: Number(form.get("stock") ?? 1),
      shippingType: String(form.get("shippingType") ?? SHIPPING_TYPES[0]),
      location: String(form.get("location") ?? "Dhaka").trim(),
      description: String(form.get("description") ?? "").trim(),
      image: imageUrl || String(form.get("imageUrlInput") ?? "").trim(),
      sellerName: session.user.name,
      sellerEmail: session.user.email,
      approvalStatus: "pending",
      isAvailable: true,
    }

    if (!payload.title || !payload.image || payload.price <= 0) {
      toast.add({
        type: "error",
        description: "Title, valid price, and product image are required.",
      })
      return
    }

    setSubmitting(true)
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const res = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        toast.add({ type: "error", description: "Failed to add product." })
        return
      }
      toast.add({
        type: "success",
        description: "Product submitted for admin approval!",
      })
      router.push("/dashboard/seller/my-products")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl rounded-2xl border border-border bg-card/60 p-6">
      <h2 className="text-xl font-semibold">Add New Product</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        List an item in your BecheDaw store. New products are reviewed by an admin before going live.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium">Product Title</label>
          <input
            name="title"
            required
            placeholder="e.g. Wireless Noise-Canceling Headphones"
            className={inputClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Category</label>
            <select name="category" className={inputClass}>
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Brand (Optional)</label>
            <input name="brand" placeholder="e.g. Sony, Samsung" className={inputClass} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-medium">Price (USD)</label>
            <input
              name="price"
              type="number"
              step="0.01"
              min="0.5"
              required
              placeholder="49.99"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              Original Price (Optional)
            </label>
            <input
              name="originalPrice"
              type="number"
              step="0.01"
              min="0"
              placeholder="69.99"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Stock Quantity</label>
            <input
              name="stock"
              type="number"
              min="0"
              defaultValue={10}
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Shipping Method</label>
            <select name="shippingType" className={inputClass}>
              {SHIPPING_TYPES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Ships From</label>
            <input
              name="location"
              defaultValue="Dhaka"
              placeholder="Dhaka, Chattogram..."
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Product Image</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              name="imageUrlInput"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or upload an image"
              className={inputClass}
            />
            <label className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-input px-4 text-xs font-medium hover:bg-muted">
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <UploadCloud className="size-4" />
              )}
              Upload
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">Description</label>
          <textarea
            name="description"
            rows={4}
            required
            placeholder="Describe features, condition, warranty, and what's in the box..."
            className="w-full rounded-lg border border-input bg-background/60 p-3 text-sm outline-none focus:border-[#2f6bff]"
          />
        </div>

        <button
          type="submit"
          disabled={submitting || uploading}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2f6bff] px-6 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
        >
          {submitting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <PlusCircle className="size-4" />
          )}
          Publish Product
        </button>
      </form>
    </div>
  )
}

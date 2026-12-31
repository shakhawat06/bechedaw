"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Heart, Loader2, Minus, Plus, ShoppingCart } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import { useCart } from "@/components/cart/cart-context"
import { useWishlist } from "@/components/cart/wishlist-context"
import { toast } from "@/components/ui/toast"
import type { ProductDocument } from "@/lib/product-options"

export function BuyProductActions({ product }: { product: ProductDocument }) {
  const { data: session } = useSession()
  const user = session?.user
  const router = useRouter()
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const maxStock = typeof product.stock === "number" ? product.stock : 99
  const outOfStock = maxStock <= 0
  const saved = isWishlisted(product._id)

  const [quantity, setQuantity] = useState(1)
  const [shippingAddress, setShippingAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "cod">("stripe")
  const [submitting, setSubmitting] = useState(false)

  function handleAddToCart() {
    if (outOfStock) return
    addItem(
      {
        productId: product._id,
        title: product.title,
        price: product.price,
        image: product.image,
        sellerEmail: product.sellerEmail,
        sellerName: product.sellerName,
        stock: maxStock,
      },
      quantity
    )
    toast.add({
      type: "success",
      description: `Added ${quantity} × ${product.title} to your cart.`,
    })
  }

  function handleToggleWishlist() {
    const added = toggleWishlist({
      productId: product._id,
      title: product.title,
      price: product.price,
      image: product.image,
      sellerEmail: product.sellerEmail,
      sellerName: product.sellerName,
      stock: maxStock,
    })
    toast.add({
      type: "success",
      description: added ? "Saved to wishlist." : "Removed from wishlist.",
    })
  }

  async function handleBuyNow() {
    if (!user) {
      router.push(`/signin?redirectTo=/products/${product._id}`)
      return
    }
    if (user.role !== "customer") {
      toast.add({
        type: "error",
        description: "Only buyer accounts can place orders.",
      })
      return
    }
    if (!shippingAddress.trim()) {
      toast.add({
        type: "error",
        description: "Please enter a shipping address.",
      })
      return
    }

    setSubmitting(true)
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product._id,
          quantity,
          buyerName: user.name,
          buyerEmail: user.email,
          shippingAddress: shippingAddress.trim(),
          phone: phone.trim(),
          paymentMethod,
        }),
      })

      const result = await res.json()
      if (!res.ok) {
        toast.add({
          type: "error",
          description: result.message || "Could not place order.",
        })
        return
      }

      if (result.insertedId) {
        if (paymentMethod === "cod") {
          toast.add({
            type: "success",
            description: "Order placed with Cash on Delivery!",
          })
          router.push("/dashboard/customer/orders")
        } else {
          toast.add({
            type: "success",
            description: "Order placed! Redirecting to payment...",
          })
          router.push(`/dashboard/customer/orders/payment/${result.insertedId}`)
        }
      }
    } catch {
      toast.add({
        type: "error",
        description: "Network error while placing order.",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Quantity */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-muted-foreground">Quantity</span>
        <div className="inline-flex items-center rounded-lg border border-input bg-background/60">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={outOfStock || quantity <= 1}
            className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <Minus className="size-4" />
          </button>
          <span className="min-w-10 text-center text-sm font-semibold">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
            disabled={outOfStock || quantity >= maxStock}
            className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus className="size-4" />
          </button>
        </div>
        <span className="text-xs text-muted-foreground">
          {outOfStock ? "Out of stock" : `${maxStock} available`}
        </span>
      </div>

      {/* Shipping Inputs */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Delivery Address
          </label>
          <input
            type="text"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            placeholder="House, Road, Area, City"
            className="h-10 w-full rounded-lg border border-input bg-background/60 px-3 text-sm outline-none focus:border-[#2f6bff]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Contact Phone
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1700-000000"
            className="h-10 w-full rounded-lg border border-input bg-background/60 px-3 text-sm outline-none focus:border-[#2f6bff]"
          />
        </div>
      </div>

      {/* Payment Method */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setPaymentMethod("stripe")}
          className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
            paymentMethod === "stripe"
              ? "border-[#2f6bff] bg-[#2f6bff]/15 text-[#6ea8ff]"
              : "border-input text-muted-foreground hover:bg-muted"
          }`}
        >
          Pay Online (Stripe)
        </button>
        <button
          type="button"
          onClick={() => setPaymentMethod("cod")}
          className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
            paymentMethod === "cod"
              ? "border-[#2f6bff] bg-[#2f6bff]/15 text-[#6ea8ff]"
              : "border-input text-muted-foreground hover:bg-muted"
          }`}
        >
          Cash on Delivery (COD)
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="button"
          disabled={outOfStock || submitting}
          onClick={handleBuyNow}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#0a1f44] via-[#2f6bff] to-[#2f6bff] px-6 text-sm font-semibold text-white shadow-lg shadow-[#2f6bff]/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Placing Order...
            </>
          ) : (
            <>
              Buy Now (${(Number(product.price) * quantity).toFixed(2)})
              <ArrowRight className="size-4" />
            </>
          )}
        </button>

        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAddToCart}
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-input bg-card px-5 text-sm font-semibold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingCart className="size-4" />
          Add to Cart
        </button>

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label="Toggle wishlist"
          className={`flex h-12 items-center justify-center rounded-xl border px-4 transition ${
            saved
              ? "border-rose-500/50 bg-rose-500/10 text-rose-400"
              : "border-input bg-card text-muted-foreground hover:bg-muted"
          }`}
        >
          <Heart className={`size-4 ${saved ? "fill-current" : ""}`} />
        </button>
      </div>
    </div>
  )
}

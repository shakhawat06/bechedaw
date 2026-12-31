"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Loader2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"

import { useCart } from "@/components/cart/cart-context"
import { useSession } from "@/lib/auth-client"
import { toast } from "@/components/ui/toast"

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart()
  const { data: session } = useSession()
  const router = useRouter()

  const [shippingAddress, setShippingAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "cod">("stripe")
  const [submitting, setSubmitting] = useState(false)

  async function handleCheckoutCart() {
    if (!session?.user) {
      router.push("/signin?redirectTo=/cart")
      return
    }
    if (session.user.role !== "customer") {
      toast.add({
        type: "error",
        description: "Only buyer accounts can place orders.",
      })
      return
    }
    if (!shippingAddress.trim()) {
      toast.add({
        type: "error",
        description: "Please enter your delivery address.",
      })
      return
    }

    setSubmitting(true)
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      let lastOrderId = ""

      for (const item of items) {
        const res = await fetch(`${API_URL}/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: item.productId,
            title: item.title,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
            buyerName: session.user.name,
            buyerEmail: session.user.email,
            sellerEmail: item.sellerEmail,
            shippingAddress: shippingAddress.trim(),
            phone: phone.trim(),
            paymentMethod,
          }),
        })
        const data = await res.json()
        if (!res.ok) {
          toast.add({
            type: "error",
            description: data.message || `Failed to order ${item.title}`,
          })
          return
        }
        if (data.insertedId) lastOrderId = data.insertedId
      }

      clearCart()
      toast.add({
        type: "success",
        description:
          paymentMethod === "cod"
            ? "Orders placed with Cash on Delivery!"
            : "Orders placed successfully!",
      })
      if (paymentMethod === "stripe" && items.length === 1 && lastOrderId) {
        router.push(`/dashboard/customer/orders/payment/${lastOrderId}`)
      } else {
        router.push("/dashboard/customer/orders")
      }
    } catch {
      toast.add({
        type: "error",
        description: "Something went wrong while placing your orders.",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex-1 pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-card/60 p-12 text-center">
            <ShoppingBag className="mx-auto size-12 text-muted-foreground" />
            <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore BecheDaw to find great deals across all categories.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2f6bff] px-5 py-2.5 text-sm font-medium text-white hover:brightness-110"
            >
              Start Shopping
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            {/* Items */}
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card/60 p-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="size-20 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.productId}`}
                      className="truncate font-semibold hover:text-[#6ea8ff]"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      Seller: {item.sellerName}
                    </p>
                    <p className="mt-1 font-bold text-[#6ea8ff]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="inline-flex items-center rounded-lg border border-input bg-background/60">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="p-1.5 text-muted-foreground hover:text-foreground"
                        aria-label="Decrease"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="min-w-7 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="p-1.5 text-muted-foreground hover:text-foreground"
                        aria-label="Increase"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      aria-label="Remove item"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="h-fit rounded-2xl border border-border bg-card/70 p-6">
              <h2 className="text-lg font-semibold">Order Summary</h2>
              <div className="mt-4 space-y-2 border-b border-border pb-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span>Free</span>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-[#6ea8ff]">${subtotal.toFixed(2)}</span>
              </div>

              <div className="mt-5 space-y-3">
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
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1700-000000"
                    className="h-10 w-full rounded-lg border border-input bg-background/60 px-3 text-sm outline-none focus:border-[#2f6bff]"
                  />
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("stripe")}
                    className={`flex-1 rounded-lg border py-2 text-xs font-medium transition ${
                      paymentMethod === "stripe"
                        ? "border-[#2f6bff] bg-[#2f6bff]/15 text-[#6ea8ff]"
                        : "border-input text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    Stripe
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`flex-1 rounded-lg border py-2 text-xs font-medium transition ${
                      paymentMethod === "cod"
                        ? "border-[#2f6bff] bg-[#2f6bff]/15 text-[#6ea8ff]"
                        : "border-input text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={handleCheckoutCart}
                className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#0a1f44] via-[#2f6bff] to-[#2f6bff] text-sm font-semibold text-white shadow-lg shadow-[#2f6bff]/25 transition hover:brightness-110 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    Place Order (${subtotal.toFixed(2)})
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

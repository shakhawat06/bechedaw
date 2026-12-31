"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react"

function VerifyPaymentContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [message, setMessage] = useState("Verifying your payment with Stripe...")

  useEffect(() => {
    if (!sessionId) return

    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/verify-payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (res) => {
        const data = await res.json()
        if (!res.ok) {
          throw new Error(data.message || "Payment verification failed.")
        }
        setStatus("success")
        setMessage(`Payment of $${Number(data.amount).toFixed(2)} confirmed!`)
      })
      .catch((err) => {
        setStatus("error")
        setMessage(err instanceof Error ? err.message : "Verification error.")
      })
  }, [sessionId])

  const effectiveStatus = sessionId ? status : "error"
  const effectiveMessage = sessionId ? message : "Missing Stripe session ID."

  return (
    <div className="max-w-md rounded-2xl border border-border bg-card/70 p-8 text-center">
      {effectiveStatus === "loading" && (
        <>
          <Loader2 className="mx-auto size-10 animate-spin text-[#2f6bff]" />
          <h2 className="mt-4 text-lg font-semibold">Confirming Payment</h2>
          <p className="mt-1 text-sm text-muted-foreground">{effectiveMessage}</p>
        </>
      )}

      {effectiveStatus === "success" && (
        <>
          <CheckCircle2 className="mx-auto size-10 text-emerald-400" />
          <h2 className="mt-4 text-lg font-semibold">Payment Successful</h2>
          <p className="mt-1 text-sm text-muted-foreground">{effectiveMessage}</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/dashboard/customer/orders"
              className="rounded-lg bg-[#2f6bff] px-4 py-2 text-sm font-medium text-white"
            >
              View Orders
            </Link>
            <Link
              href="/dashboard/customer/payments"
              className="rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Payment History
            </Link>
          </div>
        </>
      )}

      {effectiveStatus === "error" && (
        <>
          <TriangleAlert className="mx-auto size-10 text-destructive" />
          <h2 className="mt-4 text-lg font-semibold">Verification Issue</h2>
          <p className="mt-1 text-sm text-muted-foreground">{effectiveMessage}</p>
          <Link
            href="/dashboard/customer/orders"
            className="mt-6 inline-block rounded-lg border border-input px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            Back to Orders
          </Link>
        </>
      )}
    </div>
  )
}

export default function OrderPaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-muted-foreground">
          Loading payment status...
        </div>
      }
    >
      <VerifyPaymentContent />
    </Suspense>
  )
}

"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Loader2, Star } from "lucide-react"
import { useSession } from "@/lib/auth-client"
import { toast } from "@/components/ui/toast"

type Review = {
  _id: string
  buyerName: string
  buyerEmail: string
  rating: number
  comment: string
  createdAt: string
}

export function ProductReviews({
  productId,
  initialAvg,
  initialCount,
}: {
  productId: string
  initialAvg?: number
  initialCount?: number
}) {
  const { data: session } = useSession()
  const [reviews, setReviews] = useState<Review[]>([])
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [avg, setAvg] = useState(initialAvg ?? 0)
  const [count, setCount] = useState(initialCount ?? 0)

  useEffect(() => {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    fetch(`${API_URL}/products/${productId}/reviews`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setReviews(data)
      })
      .catch(() => {})
  }, [productId])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!session?.user?.email) {
      toast.add({ type: "error", description: "Please sign in to leave a review." })
      return
    }
    if (!comment.trim()) return

    setSubmitting(true)
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const res = await fetch(`${API_URL}/products/${productId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerName: session.user.name,
          buyerEmail: session.user.email,
          rating,
          comment: comment.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.add({ type: "error", description: data.message || "Failed to post review." })
        return
      }
      if (data.review) {
        setReviews((prev) => [data.review, ...prev])
      }
      if (typeof data.ratingAvg === "number") setAvg(data.ratingAvg)
      if (typeof data.reviewCount === "number") setCount(data.reviewCount)
      setComment("")
      toast.add({ type: "success", description: "Review submitted!" })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="mt-10 rounded-2xl border border-border/80 bg-card/60 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="text-xl font-semibold">Ratings & Reviews</h2>
          <p className="text-sm text-muted-foreground">
            {count > 0
              ? `${avg} out of 5 stars (${count} ${count === 1 ? "review" : "reviews"})`
              : "No reviews yet. Be the first to review!"}
          </p>
        </div>
        {count > 0 && (
          <div className="flex items-center gap-1 rounded-full bg-[#2f6bff]/15 px-3 py-1 text-sm font-bold text-[#6ea8ff]">
            <Star className="size-4 fill-current" />
            {avg}
          </div>
        )}
      </div>

      {session?.user && (
        <form onSubmit={handleSubmit} className="mt-6 space-y-3 border-b border-border pb-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">Your Rating:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-0.5"
                >
                  <Star
                    className={`size-5 ${
                      star <= rating
                        ? "fill-[#2f6bff] text-[#2f6bff]"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            required
            placeholder="Share your experience with this product..."
            className="w-full rounded-lg border border-input bg-background/60 p-3 text-sm outline-none focus:border-[#2f6bff]"
          />

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2f6bff] px-4 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-50"
          >
            {submitting && <Loader2 className="size-3.5 animate-spin" />}
            Submit Review
          </button>
        </form>
      )}

      <div className="mt-6 space-y-4">
        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">No buyer reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="rounded-xl border border-border/60 bg-background/40 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{r.buyerName}</span>
                <div className="flex items-center gap-0.5 text-[#2f6bff]">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} className="size-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
              <p className="mt-2 text-[11px] text-muted-foreground">
                {new Date(r.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

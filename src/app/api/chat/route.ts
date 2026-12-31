import { NextResponse } from "next/server"

type ChatMessage = {
  role: "user" | "model"
  text: string
}

type ProductSnippet = {
  _id: string
  title: string
  category: string
  price: number
  stock?: number
  approvalStatus?: string
  isAvailable?: boolean
}

async function getCatalogContext(): Promise<string> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  if (!apiUrl) return "Catalog unavailable."

  try {
    const res = await fetch(`${apiUrl}/products`, {
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    })
    if (!res.ok) return "Catalog unavailable."
    const products = (await res.json()) as ProductSnippet[]
    if (!Array.isArray(products)) return "Catalog unavailable."

    const approved = products
      .filter((p) => p.approvalStatus === "approved" && p.isAvailable !== false)
      .slice(0, 20)

    if (approved.length === 0) {
      return "There are currently no approved products listed in the store."
    }

    return approved
      .map(
        (p) =>
          `- ${p.title} | Category: ${p.category} | Price: $${Number(p.price).toFixed(2)} | Stock: ${p.stock ?? "available"} | Link: /products/${p._id}`
      )
      .join("\n")
  } catch {
    return "Catalog temporarily unreachable."
  }
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "GEMINI_API_KEY is not configured. Add GEMINI_API_KEY to web/.env and restart the server.",
      },
      { status: 503 }
    )
  }

  let body: { messages?: ChatMessage[] }
  try {
    body = (await request.json()) as { messages?: ChatMessage[] }
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 })
  }

  const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : []
  if (messages.length === 0) {
    return NextResponse.json({ error: "No messages provided." }, { status: 400 })
  }

  const catalogContext = await getCatalogContext()

  const systemInstruction = [
    "You are the BecheDaw AI Shopping Assistant for BecheDaw (a multi-vendor e-commerce marketplace like Daraz.com.bd).",
    "Help buyers find products, compare options, understand Stripe online payment vs Cash on Delivery (COD), track orders (/dashboard/customer/orders), and help sellers learn how to list products (/signup as Seller -> /dashboard/seller/add-product).",
    "Keep replies concise, friendly, and accurate. Only recommend products that appear in the live catalog below; if asked for something not listed, say so honestly and suggest browsing /products.",
    "",
    "Live Approved Catalog:",
    catalogContext,
  ].join("\n")

  const contents = messages.map((m) => ({
    role: m.role === "model" ? "model" : "user",
    parts: [{ text: String(m.text ?? "") }],
  }))

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemInstruction }],
          },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 512,
          },
        }),
      }
    )

    const data = await geminiRes.json()
    if (!geminiRes.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message || "Gemini API returned an error. Check your API key.",
        },
        { status: 502 }
      )
    }

    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text ?? "")
        .join("")
        .trim() || "Sorry, I couldn't generate a response right now."

    return NextResponse.json({ reply })
  } catch {
    return NextResponse.json(
      { error: "Failed to reach Gemini API." },
      { status: 502 }
    )
  }
}

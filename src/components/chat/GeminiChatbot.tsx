"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { Bot, Loader2, MessageSquare, Send, Sparkles, Trash2, X } from "lucide-react"

type Message = {
  role: "user" | "model"
  text: string
}

const STARTER_PROMPTS = [
  "What products are available?",
  "How do I pay with Cash on Delivery?",
  "How can I sell on BecheDaw?",
]

const INITIAL_MESSAGE: Message = {
  role: "model",
  text: "Hi! I'm the BecheDaw AI Assistant powered by Gemini. Ask me about products, categories, orders, or selling on BecheDaw!",
}

export function GeminiChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, open, loading])

  async function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    const nextMessages: Message[] = [...messages, { role: "user", text: trimmed }]
    setMessages(nextMessages)
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.filter((_, idx) => idx > 0), // skip initial static greeting
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            text: data.error || "Something went wrong. Please try again.",
          },
        ])
        return
      }

      setMessages((prev) => [
        ...prev,
        { role: "model", text: data.reply || "No response received." },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Network error reaching BecheDaw AI. Please try again.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    void sendMessage(input)
  }

  return (
    <div className="fixed right-5 bottom-5 z-50">
      {open && (
        <div className="mb-3 flex h-[480px] w-[350px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-linear-to-r from-[#0a1f44] via-[#2f6bff] to-[#2f6bff] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-white/15">
                <Bot className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-none">BecheDaw AI</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-white/85">
                  <Sparkles className="size-2.5" />
                  Powered by Gemini
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([INITIAL_MESSAGE])}
                aria-label="Clear chat"
                className="rounded-lg p-1.5 text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                <Trash2 className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-lg p-1.5 text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-[#2f6bff] text-white"
                      : "rounded-bl-sm border border-border bg-background/80 text-foreground"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-full border border-[#2f6bff]/40 bg-[#2f6bff]/10 px-3 py-1 text-[11px] font-medium text-[#6ea8ff] transition hover:bg-[#2f6bff] hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border bg-background/80 px-3.5 py-2.5 text-xs text-muted-foreground">
                  <Loader2 className="size-3.5 animate-spin text-[#2f6bff]" />
                  Thinking...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-border bg-background/60 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask BecheDaw AI..."
              disabled={loading}
              className="h-9 flex-1 rounded-lg border border-input bg-card px-3 text-xs text-foreground outline-none focus:border-[#2f6bff]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#2f6bff] text-white transition hover:brightness-110 disabled:opacity-50"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        className="ml-auto flex size-13 items-center justify-center rounded-full bg-linear-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-xl shadow-[#2f6bff]/35 ring-2 ring-[#6ea8ff]/40 transition hover:scale-105"
      >
        {open ? <X className="size-6" /> : <MessageSquare className="size-6" />}
      </button>
    </div>
  )
}

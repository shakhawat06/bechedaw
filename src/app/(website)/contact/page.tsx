"use client"

import { useState, type FormEvent } from "react"
import { Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react"
import { toast } from "@/components/ui/toast"

const inputClass =
  "h-10 w-full rounded-lg border border-input bg-background/60 px-3 text-sm text-foreground outline-none transition focus:border-[#2f6bff]"

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSent(true)
    setName("")
    setEmail("")
    setSubject("")
    setMessage("")
    toast.add({
      type: "success",
      description: "Message received! Our support team will reply soon.",
    })
  }

  return (
    <main className="flex-1 pt-24 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          {/* Info Panel */}
          <div className="space-y-6 rounded-2xl border border-border/80 bg-card/60 p-7">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#2f6bff] uppercase">
                Contact Bechedaw.com
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight">
                Get in touch
              </h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Have a question about an order, seller account, or payment? Send us a
                message or use our direct support channels.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/50 p-4">
                <Mail className="mt-0.5 size-5 shrink-0 text-[#2f6bff]" />
                <div>
                  <h2 className="text-sm font-semibold">Email Support</h2>
                  <a
                    href="mailto:support@bechedaw.com"
                    className="text-xs text-muted-foreground hover:text-[#6ea8ff]"
                  >
                    support@bechedaw.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/50 p-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-[#2f6bff]" />
                <div>
                  <h2 className="text-sm font-semibold">Phone</h2>
                  <a
                    href="tel:+8801700000000"
                    className="text-xs text-muted-foreground hover:text-[#6ea8ff]"
                  >
                    +880 1700-000000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border/70 bg-background/50 p-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#2f6bff]" />
                <div>
                  <h2 className="text-sm font-semibold">Office</h2>
                  <p className="text-xs text-muted-foreground">Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#2f6bff]/30 bg-[#2f6bff]/10 p-3.5 text-xs text-[#6ea8ff]">
              <MessageSquare className="size-4 shrink-0" />
              <span>
                Need instant help? Try the BecheDaw AI chatbot in the bottom-right corner.
              </span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-border/80 bg-card/60 p-7">
            <h2 className="text-xl font-semibold">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              We typically respond within 24 hours.
            </p>

            {sent && (
              <div className="mt-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-400">
                Thank you for reaching out! Your message has been submitted.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Order inquiry, seller support..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium">Message</label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full rounded-lg border border-input bg-background/60 p-3 text-sm outline-none focus:border-[#2f6bff]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2f6bff] px-6 text-sm font-semibold text-white transition hover:brightness-110"
              >
                <Send className="size-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

import type { ReactNode } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")
  if (session.user.role !== "customer" && session.user.role !== "admin") {
    redirect("/dashboard")
  }

  return <>{children}</>
}

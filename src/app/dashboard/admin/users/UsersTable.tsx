"use client"

import { useState } from "react"
import { toast } from "@/components/ui/toast"

type AdminUser = {
  _id: string
  name: string
  email: string
  role?: string
  phone?: string | number
  area?: string
}

export function UsersTable({ users: initial }: { users: AdminUser[] }) {
  const [users, setUsers] = useState(initial)

  async function handleRoleChange(id: string, role: string) {
    const API_URL = process.env.NEXT_PUBLIC_API_URL
    const res = await fetch(`${API_URL}/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    })
    if (res.ok) {
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)))
      toast.add({ type: "success", description: `User role updated to ${role}.` })
    } else {
      toast.add({ type: "error", description: "Failed to update role." })
    }
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card/60">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border text-xs text-muted-foreground uppercase">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Area</th>
            <th className="px-4 py-3">Role</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {users.map((u) => (
            <tr key={u._id}>
              <td className="px-4 py-3 font-medium">{u.name}</td>
              <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
              <td className="px-4 py-3 text-muted-foreground">{u.area || "—"}</td>
              <td className="px-4 py-3">
                <select
                  value={u.role || "customer"}
                  onChange={(e) => handleRoleChange(u._id, e.target.value)}
                  aria-label={`Role for ${u.name}`}
                  className="h-8 rounded-md border border-input bg-background px-2 text-xs capitalize outline-none focus:border-[#2f6bff]"
                >
                  <option value="customer">Buyer (customer)</option>
                  <option value="seller">Seller</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

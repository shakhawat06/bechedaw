import { UsersTable } from "./UsersTable"

export default async function AdminUsersPage() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL
  const res = await fetch(`${API_URL}/users`, { cache: "no-store" })
  const users = res.ok ? await res.json() : []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Manage Users</h2>
        <p className="text-sm text-muted-foreground">
          View all registered buyers, sellers, and admins and update roles.
        </p>
      </div>
      <UsersTable users={Array.isArray(users) ? users : []} />
    </div>
  )
}

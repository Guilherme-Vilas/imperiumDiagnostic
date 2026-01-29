import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { userId } = await auth()

  if (!userId) {
    redirect("/sign-in")
  }

  return (
    <div className="flex h-screen bg-slate-900">
      <nav className="w-64 bg-slate-950 border-r border-slate-800 p-6">
        <div className="text-xl font-bold text-amber-400 mb-8">
          IMPERIUM ADMIN
        </div>
        <div className="space-y-2">
          <a href="/admin" className="block px-4 py-2 rounded hover:bg-slate-800 text-white">
            Dashboard
          </a>
          <a href="/admin/leads" className="block px-4 py-2 rounded hover:bg-slate-800 text-white">
            Leads
          </a>
          <a href="/admin/analytics" className="block px-4 py-2 rounded hover:bg-slate-800 text-white">
            Analytics
          </a>
        </div>
      </nav>
      <main className="flex-1 overflow-auto bg-slate-900 text-white">
        {children}
      </main>
    </div>
  )
}

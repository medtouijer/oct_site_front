import { auth } from "@/auth"
import { redirect } from "next/navigation"
import AdminSidebar from "@/components/admin/AdminSidebar"
import { ApolloWrapper } from "@/components/ApolloWrapper"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) redirect("/admin/login")

  return (
    <ApolloWrapper>
      <div className="flex h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 overflow-auto">
          <main className="p-8 max-w-6xl">{children}</main>
        </div>
      </div>
    </ApolloWrapper>
  )
}

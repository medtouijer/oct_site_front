"use client"

import { useQuery } from "@apollo/client"
import { ADMIN_GET_PAGE } from "@/lib/adminQueries"
import PageSiteForm from "@/components/admin/PageSiteForm"
import { use } from "react"

export default function EditPageSitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data, loading } = useQuery(ADMIN_GET_PAGE, { variables: { id } })

  if (loading) return <p className="text-gray-400 text-sm p-4">Chargement…</p>

  const item = data?.octPageAdmin
  if (!item) return <p className="text-red-500 text-sm p-4">Page introuvable.</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Modifier la page</h1>
      <PageSiteForm initial={item} />
    </div>
  )
}

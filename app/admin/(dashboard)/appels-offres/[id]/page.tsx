"use client"

import { useQuery } from "@apollo/client"
import { ADMIN_GET_APPEL } from "@/lib/adminQueries"
import AppelOffreForm from "@/components/admin/AppelOffreForm"
import { use } from "react"

export default function EditAppelPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data, loading } = useQuery(ADMIN_GET_APPEL, { variables: { id } })

  if (loading) return <p className="text-gray-400 text-sm p-4">Chargement…</p>

  const item = data?.octAppelOffreAdmin
  if (!item) return <p className="text-red-500 text-sm p-4">Appel d&apos;offres introuvable.</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Modifier l&apos;appel d&apos;offres</h1>
      <AppelOffreForm initial={item} />
    </div>
  )
}

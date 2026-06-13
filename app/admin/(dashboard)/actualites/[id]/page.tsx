"use client"

import { useQuery } from "@apollo/client"
import { ADMIN_GET_ACTUALITE } from "@/lib/adminQueries"
import ActualiteForm from "@/components/admin/ActualiteForm"
import { use } from "react"

export default function EditActualitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data, loading } = useQuery(ADMIN_GET_ACTUALITE, { variables: { id } })

  if (loading) return <p className="text-gray-400 text-sm p-4">Chargement…</p>

  const item = data?.octActualiteAdmin
  if (!item) return <p className="text-red-500 text-sm p-4">Actualité introuvable.</p>

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Modifier l&apos;actualité</h1>
      <ActualiteForm initial={item} />
    </div>
  )
}

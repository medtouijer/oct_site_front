"use client"

import { useQuery, useMutation } from "@apollo/client"
import Link from "next/link"
import { ADMIN_GET_APPELS, DELETE_APPEL } from "@/lib/adminQueries"

interface Appel {
  id: string
  reference: string
  titre_fr: string
  statut: string
  date_publication: string
  date_limite: string | null
}

const STATUT_LABEL: Record<string, string> = {
  en_cours: "En cours",
  cloture: "Clôturé",
  annule: "Annulé",
}

const STATUT_CLASS: Record<string, string> = {
  en_cours: "bg-green-50 text-green-700",
  cloture: "bg-gray-100 text-gray-500",
  annule: "bg-red-50 text-red-600",
}

export default function AppelsOffresPage() {
  const { data, loading, refetch } = useQuery(ADMIN_GET_APPELS)
  const [deleteAppel] = useMutation(DELETE_APPEL)

  const items: Appel[] = data?.octAppelsOffresAdmin ?? []

  async function handleDelete(id: string, titre: string) {
    if (!confirm(`Supprimer "${titre}" ?`)) return
    await deleteAppel({ variables: { id } })
    refetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Appels d&apos;offres</h1>
        <Link
          href="/admin/appels-offres/new"
          className="px-4 py-2 bg-[#C0272D] text-white text-sm font-medium rounded-lg hover:bg-[#a81f24] transition"
        >
          + Nouveau
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-400 text-sm">Chargement…</p>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Référence</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Titre</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Statut</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Date limite</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{item.reference}</td>
                  <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{item.titre_fr}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${STATUT_CLASS[item.statut] ?? "bg-gray-100 text-gray-500"}`}>
                      {STATUT_LABEL[item.statut] ?? item.statut}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{item.date_limite ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <Link href={`/admin/appels-offres/${item.id}`} className="text-blue-600 hover:underline text-xs">
                        Modifier
                      </Link>
                      <button onClick={() => handleDelete(item.id, item.titre_fr)} className="text-red-500 hover:underline text-xs">
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <p className="text-center py-10 text-gray-400 text-sm">Aucun appel d&apos;offres</p>}
        </div>
      )}
    </div>
  )
}

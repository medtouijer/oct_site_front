"use client"

import { useQuery, useMutation } from "@apollo/client"
import Link from "next/link"
import { ADMIN_GET_ACTUALITES, DELETE_ACTUALITE } from "@/lib/adminQueries"

interface Actualite {
  id: string
  titre_fr: string
  categorie: string
  date_publication: string
  publie: boolean
}

export default function ActualitesPage() {
  const { data, loading, refetch } = useQuery(ADMIN_GET_ACTUALITES)
  const [deleteActualite] = useMutation(DELETE_ACTUALITE)

  const items: Actualite[] = data?.octActualitesAdmin ?? []

  async function handleDelete(id: string, titre: string) {
    if (!confirm(`Supprimer "${titre}" ?`)) return
    await deleteActualite({ variables: { id } })
    refetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Actualités</h1>
        <Link
          href="/admin/actualites/new"
          className="px-4 py-2 bg-[#C0272D] text-white text-sm font-medium rounded-lg hover:bg-[#a81f24] transition"
        >
          + Nouvelle
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-400 text-sm">Chargement…</p>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Titre</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Catégorie</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Date</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Statut</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">
                    {item.titre_fr}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{item.categorie}</td>
                  <td className="px-4 py-3 text-gray-500">{item.date_publication}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        item.publie
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {item.publie ? "Publié" : "Brouillon"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <Link
                        href={`/admin/actualites/${item.id}`}
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Modifier
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id, item.titre_fr)}
                        className="text-red-500 hover:underline text-xs"
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && (
            <p className="text-center py-10 text-gray-400 text-sm">Aucune actualité</p>
          )}
        </div>
      )}
    </div>
  )
}

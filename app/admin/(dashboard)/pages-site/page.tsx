"use client"

import { useQuery, useMutation } from "@apollo/client"
import Link from "next/link"
import { ADMIN_GET_PAGES, DELETE_PAGE } from "@/lib/adminQueries"

interface PageSite {
  id: string
  slug: string
  titre_fr: string
  ordre: number
  actif: boolean
}

export default function PagesSitePage() {
  const { data, loading, refetch } = useQuery(ADMIN_GET_PAGES)
  const [deletePage] = useMutation(DELETE_PAGE)

  const items: PageSite[] = data?.octPagesAdmin ?? []

  async function handleDelete(id: string, titre: string) {
    if (!confirm(`Supprimer la page "${titre}" ?`)) return
    await deletePage({ variables: { id } })
    refetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Pages du site</h1>
        <Link
          href="/admin/pages-site/new"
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
                <th className="text-left px-4 py-3 text-gray-500 font-medium w-8">#</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Titre</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Slug</th>
                <th className="text-left px-4 py-3 text-gray-500 font-medium">Statut</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 text-gray-400 text-xs">{item.ordre}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{item.titre_fr}</td>
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{item.slug}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${item.actif ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {item.actif ? "Actif" : "Inactif"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <Link href={`/oct/${item.slug}`} target="_blank" className="text-gray-400 hover:text-gray-600 text-xs">
                        Voir
                      </Link>
                      <Link href={`/admin/pages-site/${item.id}`} className="text-blue-600 hover:underline text-xs">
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
          {items.length === 0 && <p className="text-center py-10 text-gray-400 text-sm">Aucune page</p>}
        </div>
      )}
    </div>
  )
}

"use client"

import { useQuery } from "@apollo/client"
import Link from "next/link"
import { ADMIN_GET_ACTUALITES } from "@/lib/adminQueries"
import { ADMIN_GET_APPELS } from "@/lib/adminQueries"
import { ADMIN_GET_PAGES } from "@/lib/adminQueries"

function StatCard({ label, count, href, color }: { label: string; count: number; href: string; color: string }) {
  return (
    <Link href={href} className="block bg-white rounded-xl border border-gray-100 p-6 hover:shadow-sm transition">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className={`text-3xl font-semibold ${color}`}>{count}</p>
    </Link>
  )
}

export default function AdminDashboard() {
  const { data: dActu } = useQuery(ADMIN_GET_ACTUALITES)
  const { data: dAppel } = useQuery(ADMIN_GET_APPELS)
  const { data: dPages } = useQuery(ADMIN_GET_PAGES)

  const totalActu = dActu?.octActualitesAdmin?.length ?? "—"
  const publishedActu = dActu?.octActualitesAdmin?.filter((a: { publie: boolean }) => a.publie).length ?? "—"
  const enCoursAppel = dAppel?.octAppelsOffresAdmin?.filter((a: { statut: string }) => a.statut === "en_cours").length ?? "—"
  const totalPages = dPages?.octPagesAdmin?.length ?? "—"

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-2">Tableau de bord</h1>
      <p className="text-gray-500 text-sm mb-8">Gestion du contenu de site.oct.gov.tn</p>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <StatCard label="Actualités publiées" count={publishedActu} href="/admin/actualites" color="text-[#C0272D]" />
        <StatCard label="Total actualités" count={totalActu} href="/admin/actualites" color="text-gray-800" />
        <StatCard label="Appels d'offres en cours" count={enCoursAppel} href="/admin/appels-offres" color="text-orange-600" />
        <StatCard label="Pages du site" count={totalPages} href="/admin/pages-site" color="text-blue-600" />
      </div>

      <h2 className="text-base font-medium text-gray-700 mb-4">Accès rapide</h2>
      <div className="grid grid-cols-3 gap-3">
        {[
          { href: "/admin/actualites/new", label: "+ Nouvelle actualité" },
          { href: "/admin/appels-offres/new", label: "+ Nouvel appel d'offres" },
          { href: "/admin/pages-site/new", label: "+ Nouvelle page" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block py-3 px-4 bg-white border border-gray-100 rounded-xl text-sm text-gray-700 hover:bg-[#C0272D] hover:text-white hover:border-[#C0272D] transition text-center"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

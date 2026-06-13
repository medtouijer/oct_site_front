"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"

const nav = [
  { href: "/admin", label: "Tableau de bord", icon: "⊞" },
  { href: "/admin/actualites", label: "Actualités", icon: "📰" },
  { href: "/admin/appels-offres", label: "Appels d'offres", icon: "📋" },
  { href: "/admin/pages-site", label: "Pages du site", icon: "📄" },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#C0272D] flex items-center justify-center">
            <span className="text-white font-bold text-xs">O</span>
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm leading-tight">OCT Admin</p>
            <p className="text-xs text-gray-400">site.oct.gov.tn</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {nav.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition ${
                active
                  ? "bg-[#C0272D]/10 text-[#C0272D] font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:bg-gray-50 transition"
        >
          <span>🚪</span>
          Déconnexion
        </button>
      </div>
    </aside>
  )
}

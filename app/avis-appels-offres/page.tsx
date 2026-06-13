"use client";
import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { GET_APPELS_OFFRES } from "@/lib/queries";
import { Clock, FileText, ArrowRight } from "lucide-react";

export default function AppelsOffresPage() {
  const [tab, setTab] = useState<"en_cours" | "cloture" | "all">("all");
  const { data, loading } = useQuery(GET_APPELS_OFFRES);
  const all = data?.octAppelsOffres ?? [];
  const filtered = tab === "all" ? all : all.filter((a: {statut: string}) => a.statut === tab);
  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-TN", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <div className="min-h-screen bg-oct-gray">
      <div className="bg-oct-red py-14">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-red-200 text-sm mb-3">
            <Link href="/" className="hover:text-white">Accueil</Link> / <span className="text-white">Avis & Appels d&#39;offres</span>
          </nav>
          <h1 className="text-4xl font-bold text-white">Avis & Appels d&#39;offres</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex gap-2 mb-8">
          {(["all", "en_cours", "cloture"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${tab === t ? "bg-oct-red text-white" : "bg-white text-oct-gray-dark border border-oct-border hover:border-oct-red"}`}>
              {t === "all" ? "Tous" : t === "en_cours" ? "En cours" : "Clôturés"}
              <span className="ml-2 bg-black/10 px-2 py-0.5 rounded-full text-xs">
                {t === "all" ? all.length : all.filter((a: {statut: string}) => a.statut === t).length}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-3">{[1,2,3,4].map(i => <div key={i} className="h-16 bg-white rounded-xl animate-pulse" />)}</div>
        ) : (
          <div className="space-y-3">
            {filtered.map((ao: {id: string; reference: string; titre_fr: string; categorie?: string; date_publication: string; date_limite?: string; statut: string}) => (
              <div key={ao.id} className="bg-white rounded-xl border border-oct-border hover:border-oct-red/40 hover:shadow-md transition-all p-5 flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                  <FileText size={18} className="text-oct-red" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={ao.statut === "en_cours" ? "badge-en-cours" : "badge-cloture"}>
                      {ao.statut === "en_cours" ? "En cours" : "Clôturé"}
                    </span>
                    <span className="text-xs text-oct-gray-dark">{ao.reference}</span>
                    {ao.categorie && <span className="text-xs text-oct-gray-dark bg-gray-100 px-2 py-0.5 rounded-full">{ao.categorie}</span>}
                  </div>
                  <h3 className="font-semibold text-oct-text group-hover:text-oct-red transition-colors truncate">{ao.titre_fr}</h3>
                  <p className="text-xs text-oct-gray-dark mt-0.5">Publié le {formatDate(ao.date_publication)}</p>
                </div>
                {ao.date_limite && (
                  <div className="hidden md:flex items-center gap-1.5 text-sm text-oct-gray-dark shrink-0">
                    <Clock size={14} />
                    <span>Limite: {formatDate(ao.date_limite)}</span>
                  </div>
                )}
                <ArrowRight size={16} className="text-oct-gray-dark group-hover:text-oct-red transition-colors shrink-0" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

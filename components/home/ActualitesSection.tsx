"use client";
import { useState } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, Clock } from "lucide-react";

interface Actualite {
  id: string;
  titre_fr: string;
  description_fr?: string;
  date_publication: string;
  image?: string;
  categorie: string;
}

interface AppelOffre {
  id: string;
  reference: string;
  titre_fr: string;
  date_limite?: string;
  statut: string;
  categorie?: string;
}

export default function ActualitesSection({
  actualites,
  appelsOffres,
}: {
  actualites: Actualite[];
  appelsOffres: AppelOffre[];
}) {
  const [tab, setTab] = useState<"actualites" | "appels">("actualites");

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("fr-TN", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center mb-8">
          <div>
            <h2 className="section-title">Informations</h2>
            <p className="section-subtitle">Actualités et appels d&#39;offres de l&#39;OCT</p>
          </div>
          <div className="flex gap-2 md:ml-auto">
            <button
              onClick={() => setTab("actualites")}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${tab === "actualites" ? "bg-oct-red text-white" : "bg-gray-100 text-oct-gray-dark hover:bg-gray-200"}`}
            >
              Actualités
            </button>
            <button
              onClick={() => setTab("appels")}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${tab === "appels" ? "bg-oct-red text-white" : "bg-gray-100 text-oct-gray-dark hover:bg-gray-200"}`}
            >
              Appels d&#39;offres
            </button>
          </div>
        </div>

        {tab === "actualites" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {actualites.slice(0, 4).map((a) => (
              <Link href={`/actualites/${a.id}`} key={a.id} className="card group">
                <div className="h-44 bg-gradient-to-br from-red-50 to-red-100 relative overflow-hidden">
                  {a.image ? (
                    <img src={`http://172.20.200.10${a.image}`} alt={a.titre_fr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-oct-red text-5xl font-bold opacity-20">OCT</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1.5 text-xs text-oct-gray-dark mb-2">
                    <Calendar size={12} />
                    <span>{formatDate(a.date_publication)}</span>
                  </div>
                  <h3 className="font-semibold text-oct-text text-sm leading-snug group-hover:text-oct-red transition-colors line-clamp-3">
                    {a.titre_fr}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        )}

        {tab === "appels" && (
          <div className="space-y-3">
            {appelsOffres.slice(0, 10).map((ao) => (
              <div key={ao.id} className="flex items-center gap-4 p-4 rounded-xl border border-oct-border hover:border-oct-red/30 hover:bg-red-50/30 transition-all group">
                <span className={ao.statut === "en_cours" ? "badge-en-cours" : "badge-cloture"}>
                  {ao.statut === "en_cours" ? "En cours" : "Clôturé"}
                </span>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-oct-gray-dark block mb-0.5">{ao.reference}</span>
                  <span className="font-medium text-oct-text text-sm truncate block group-hover:text-oct-red transition-colors">
                    {ao.titre_fr}
                  </span>
                </div>
                {ao.date_limite && (
                  <div className="hidden sm:flex items-center gap-1.5 text-xs text-oct-gray-dark shrink-0">
                    <Clock size={12} />
                    <span>Limite: {formatDate(ao.date_limite)}</span>
                  </div>
                )}
                <ArrowRight size={16} className="text-oct-gray-dark group-hover:text-oct-red transition-colors shrink-0" />
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            href={tab === "actualites" ? "/actualites" : "/avis-appels-offres"}
            className="btn-outline"
          >
            Voir plus <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

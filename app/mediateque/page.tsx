"use client";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { GET_MEDIAS } from "@/lib/queries";
import { Play } from "lucide-react";
import { useState } from "react";

export default function MediatequePage() {
  const { data, loading } = useQuery(GET_MEDIAS, { variables: { limit: 20 } });
  const medias = data?.octMedias ?? [];
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const filtered = filter === "all" ? medias : medias.filter((m: {type: string}) => m.type === filter);

  return (
    <div className="min-h-screen bg-oct-gray">
      <div className="bg-oct-red py-14">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-red-200 text-sm mb-3">
            <Link href="/" className="hover:text-white">Accueil</Link> / <span className="text-white">Médiathèque</span>
          </nav>
          <h1 className="text-4xl font-bold text-white">Médiathèque</h1>
          <p className="text-red-100 mt-2">Photos et vidéos de l&#39;Office du Commerce de la Tunisie</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex gap-2 mb-8">
          {(["all", "image", "video"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${filter === f ? "bg-oct-red text-white" : "bg-white text-oct-gray-dark border border-oct-border hover:border-oct-red"}`}>
              {f === "all" ? "Tout" : f === "image" ? "Photos" : "Vidéos"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => <div key={i} className="h-56 bg-gray-200 rounded-2xl animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((m: {id: string; titre_fr: string; type: string; url: string; thumbnail?: string}) => (
              <div key={m.id} className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer bg-white">
                <div className="relative h-56 bg-gray-800">
                  {m.type === "video" ? (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
                      <div className="w-16 h-16 bg-oct-red rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play size={24} className="text-white ml-1" />
                      </div>
                    </div>
                  ) : m.url ? (
                    <img src={`http://172.20.200.10${m.url}`} alt={m.titre_fr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/20 text-5xl font-bold">OCT</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3 right-3">
                    <span className="bg-black/50 text-white text-xs px-2.5 py-1 rounded-full capitalize">{m.type}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-oct-text text-sm">{m.titre_fr}</h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

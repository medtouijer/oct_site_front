import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import client from "@/lib/apollo";
import { GET_ACTUALITES } from "@/lib/queries";

export const revalidate = 300;

async function getData() {
  try {
    const { data } = await client.query({ query: GET_ACTUALITES, variables: { limit: 20 } });
    return data?.octActualites ?? [];
  } catch { return []; }
}

export default async function ActualitesPage() {
  const actualites = await getData();
  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-TN", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <div className="min-h-screen bg-oct-gray">
      {/* Hero */}
      <div className="bg-oct-red py-14">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-red-200 text-sm mb-3">
            <Link href="/" className="hover:text-white">Accueil</Link> / <span className="text-white">Actualités</span>
          </nav>
          <h1 className="text-4xl font-bold text-white">Actualités</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {actualites.map((a: {id: string; titre_fr: string; description_fr?: string; image?: string; date_publication: string; categorie: string}) => (
            <Link href={`/actualites/${a.id}`} key={a.id} className="card group">
              <div className="h-52 bg-gradient-to-br from-red-50 to-red-100 overflow-hidden relative">
                {a.image ? (
                  <img src={`http://172.20.200.10${a.image}`} alt={a.titre_fr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-6xl font-bold text-oct-red opacity-15">OCT</span>
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <span className="bg-oct-red text-white text-xs px-2.5 py-1 rounded-full capitalize">{a.categorie}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs text-oct-gray-dark mb-2">
                  <Calendar size={12} />
                  <span>{formatDate(a.date_publication)}</span>
                </div>
                <h2 className="font-semibold text-oct-text leading-snug mb-3 group-hover:text-oct-red transition-colors line-clamp-2">
                  {a.titre_fr}
                </h2>
                {a.description_fr && (
                  <p className="text-sm text-oct-gray-dark line-clamp-3 leading-relaxed">{a.description_fr}</p>
                )}
                <div className="flex items-center gap-1.5 text-oct-red text-sm font-medium mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Lire plus <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {actualites.length === 0 && (
          <div className="text-center py-20 text-oct-gray-dark">
            <p className="text-lg">Aucune actualité disponible pour le moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import client from "@/lib/apollo";
import { GET_PRODUITS } from "@/lib/queries";

export const revalidate = 600;

async function getData() {
  try {
    const { data } = await client.query({ query: GET_PRODUITS });
    return data?.octProduits ?? [];
  } catch { return []; }
}

const ICONS = ["🌾", "☕", "🍃", "🍬", "📦"];
const COLORS = ["from-amber-50 to-amber-100", "from-brown-50 to-orange-100", "from-green-50 to-green-100", "from-blue-50 to-blue-100", "from-gray-50 to-gray-100"];

export default async function ProduitsPage() {
  const produits = await getData();

  return (
    <div className="min-h-screen bg-oct-gray">
      <div className="bg-oct-red py-14">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-red-200 text-sm mb-3">
            <Link href="/" className="hover:text-white">Accueil</Link> / <span className="text-white">Nos Produits</span>
          </nav>
          <h1 className="text-4xl font-bold text-white">Nos Produits</h1>
          <p className="text-red-100 mt-2">Les produits stratégiques gérés par l&#39;OCT depuis 1962</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {produits.map((p: {id: string; slug: string; nom_fr: string; description_fr?: string; image?: string}, i: number) => (
            <Link href={`/nos-produits/${p.slug}`} key={p.id}
              className={`card group p-8 text-center bg-gradient-to-br ${COLORS[i % COLORS.length]} hover:-translate-y-2 transition-all duration-300`}>
              <div className="text-7xl mb-5">{ICONS[i % ICONS.length]}</div>
              <h2 className="text-2xl font-bold text-oct-text mb-3 group-hover:text-oct-red transition-colors">{p.nom_fr}</h2>
              {p.description_fr && (
                <p className="text-oct-gray-dark text-sm leading-relaxed mb-5">{p.description_fr}</p>
              )}
              <span className="inline-flex items-center gap-1.5 text-oct-red font-semibold text-sm">
                En savoir plus <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

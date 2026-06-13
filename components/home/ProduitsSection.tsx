import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Produit {
  id: string;
  slug: string;
  nom_fr: string;
  description_fr?: string;
  image?: string;
}

const ICONS = ["🌾", "☕", "🍃", "🍬", "📦"];

export default function ProduitsSection({ produits }: { produits: Produit[] }) {
  return (
    <section className="py-16 bg-oct-gray">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Nos Produits</h2>
          <p className="section-subtitle">Les produits stratégiques gérés par l&#39;OCT</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {produits.map((p, i) => (
            <Link href={`/nos-produits/${p.slug}`} key={p.id} className="card group p-6 text-center hover:-translate-y-1 transition-transform duration-300">
              <div className="text-5xl mb-4">{ICONS[i % ICONS.length]}</div>
              <h3 className="font-bold text-oct-text text-lg mb-2 group-hover:text-oct-red transition-colors">{p.nom_fr}</h3>
              {p.description_fr && (
                <p className="text-sm text-oct-gray-dark leading-relaxed line-clamp-3">{p.description_fr}</p>
              )}
              <div className="mt-4 flex items-center justify-center gap-1 text-oct-red text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>En savoir plus</span>
                <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

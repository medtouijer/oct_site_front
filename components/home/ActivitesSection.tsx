import Link from "next/link";
import { ArrowRight, Ship, Warehouse, Truck, Package, Settings } from "lucide-react";

interface Activite {
  id: string;
  slug: string;
  titre_fr: string;
  description_fr?: string;
  image?: string;
  icone?: string;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  ship: <Ship size={28} />,
  warehouse: <Warehouse size={28} />,
  truck: <Truck size={28} />,
  package: <Package size={28} />,
  settings: <Settings size={28} />,
};

export default function ActivitesSection({ activites }: { activites: Activite[] }) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Nos Activités</h2>
          <p className="section-subtitle">Découvrez les domaines d&#39;activité de l&#39;OCT</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activites.map((a) => (
            <div key={a.id} className="card group overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-red-50 to-red-100 relative flex items-center justify-center">
                {a.image ? (
                  <img src={`http://172.20.200.10${a.image}`} alt={a.titre_fr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="text-oct-red opacity-40">
                    {a.icone ? ICON_MAP[a.icone] ?? <Package size={48} /> : <Package size={48} />}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="w-10 h-10 bg-red-50 text-oct-red rounded-xl flex items-center justify-center mb-3">
                  {a.icone ? ICON_MAP[a.icone] ?? <Package size={20} /> : <Package size={20} />}
                </div>
                <h3 className="font-bold text-oct-text text-lg mb-2 group-hover:text-oct-red transition-colors">
                  {a.titre_fr}
                </h3>
                {a.description_fr && (
                  <p className="text-sm text-oct-gray-dark leading-relaxed mb-4">{a.description_fr}</p>
                )}
                <Link href={`/nos-activites/${a.slug}`} className="flex items-center gap-1.5 text-oct-red text-sm font-semibold hover:gap-2.5 transition-all">
                  Découvrir <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

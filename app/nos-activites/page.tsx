import Link from "next/link";
import { ArrowRight, Ship, Warehouse, Truck, Package, Settings } from "lucide-react";
import client from "@/lib/apollo";
import { GET_ACTIVITES } from "@/lib/queries";

export const revalidate = 600;

async function getData() {
  try {
    const { data } = await client.query({ query: GET_ACTIVITES });
    return data?.octActivites ?? [];
  } catch { return []; }
}

const ICON_MAP: Record<string, React.ReactNode> = {
  ship: <Ship size={32} />,
  warehouse: <Warehouse size={32} />,
  truck: <Truck size={32} />,
  package: <Package size={32} />,
  settings: <Settings size={32} />,
};

export default async function ActivitesPage() {
  const activites = await getData();

  return (
    <div className="min-h-screen bg-oct-gray">
      <div className="bg-oct-red py-14">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-red-200 text-sm mb-3">
            <Link href="/" className="hover:text-white">Accueil</Link> / <span className="text-white">Nos Activités</span>
          </nav>
          <h1 className="text-4xl font-bold text-white">Nos Activités</h1>
          <p className="text-red-100 mt-2">Les domaines d&#39;intervention de l&#39;Office du Commerce de la Tunisie</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activites.map((a: {id: string; slug: string; titre_fr: string; description_fr?: string; image?: string; icone?: string}) => (
            <div key={a.id} className="card group overflow-hidden flex flex-col md:flex-row">
              <div className="md:w-48 h-48 md:h-auto bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center shrink-0">
                {a.image ? (
                  <img src={`http://172.20.200.10${a.image}`} alt={a.titre_fr} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-oct-red opacity-50">
                    {a.icone ? ICON_MAP[a.icone] ?? <Package size={48} /> : <Package size={48} />}
                  </div>
                )}
              </div>
              <div className="p-6 flex-1">
                <div className="w-10 h-10 bg-red-50 rounded-xl text-oct-red flex items-center justify-center mb-3">
                  {a.icone ? ICON_MAP[a.icone] ?? <Package size={20} /> : <Package size={20} />}
                </div>
                <h2 className="text-xl font-bold text-oct-text mb-3 group-hover:text-oct-red transition-colors">
                  {a.titre_fr}
                </h2>
                {a.description_fr && (
                  <p className="text-oct-gray-dark text-sm leading-relaxed mb-4">{a.description_fr}</p>
                )}
                <Link href={`/nos-activites/${a.slug}`} className="inline-flex items-center gap-1.5 text-oct-red font-semibold text-sm hover:gap-3 transition-all">
                  Découvrir <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

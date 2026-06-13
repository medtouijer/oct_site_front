import Link from "next/link";
import client from "@/lib/apollo";
import { GET_PAGE } from "@/lib/queries";

export const revalidate = 600;

const PAGE_META: Record<string, string> = {
  "a-propos": "À propos",
  "gouvernance": "Gouvernance",
  "notre-mission": "Notre Mission",
  "organigramme": "Organigramme",
  "nos-participations": "Nos Participations",
};

async function getData(slug: string) {
  try {
    const { data } = await client.query({ query: GET_PAGE, variables: { slug } });
    return data?.octPage;
  } catch { return null; }
}

export default async function OctPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getData(slug);
  const title = PAGE_META[slug] ?? slug;

  return (
    <div className="min-h-screen bg-oct-gray">
      <div className="bg-oct-red py-14">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-red-200 text-sm mb-3">
            <Link href="/" className="hover:text-white">Accueil</Link>
            {" / "}
            <Link href="/oct/a-propos" className="hover:text-white">OCT</Link>
            {" / "}
            <span className="text-white">{page?.titre_fr ?? title}</span>
          </nav>
          <h1 className="text-4xl font-bold text-white">{page?.titre_fr ?? title}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-14">
        <div className="bg-white rounded-2xl shadow-sm p-10">
          {page?.contenu_fr ? (
            <div className="prose prose-lg max-w-none text-oct-text leading-relaxed">
              {page.contenu_fr.split("\n").map((para: string, i: number) => (
                <p key={i} className="mb-4">{para}</p>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-oct-gray-dark">
              <p>Contenu en cours de préparation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

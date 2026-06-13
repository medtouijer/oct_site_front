import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";

interface Media {
  id: string;
  titre_fr: string;
  type: string;
  url: string;
  thumbnail?: string;
}

export default function MediatequeSection({ medias }: { medias: Media[] }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="section-title">Médiathèque</h2>
            <p className="section-subtitle">Photos et vidéos de l&#39;OCT</p>
          </div>
          <Link href="/mediateque" className="flex items-center gap-1.5 text-oct-red font-semibold hover:gap-3 transition-all">
            Voir plus <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(medias.length > 0 ? medias : [
            { id: "1", titre_fr: "Unité de conditionnement STS", type: "video", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
            { id: "2", titre_fr: "CSD de Béja", type: "image", url: "" },
            { id: "3", titre_fr: "Port de Sfax", type: "image", url: "" },
          ]).slice(0, 3).map((m) => (
            <div key={m.id} className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <div className="relative h-56 bg-gradient-to-br from-gray-700 to-gray-900">
                {m.type === "video" ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-oct-red rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={24} className="text-white ml-1" />
                    </div>
                  </div>
                ) : m.url ? (
                  <img src={`http://172.20.200.10${m.url}`} alt={m.titre_fr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/30 text-4xl font-bold">OCT</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-semibold text-sm">{m.titre_fr}</p>
                  <span className="text-xs text-gray-300 capitalize">{m.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

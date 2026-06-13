export default function MissionSection() {
  return (
    <section className="py-20 bg-oct-red relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
        <div className="inline-block bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
          Notre Mission
        </div>
        <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
          L&#39;Office du Commerce de la Tunisie est un acteur clé dans la promotion du commerce national et international
        </h2>
        <p className="text-lg text-red-100 leading-relaxed">
          Depuis 1962, l&#39;OCT assure la régulation de l&#39;offre et de la demande, veillant à l&#39;approvisionnement régulier du marché tunisien en produits de première nécessité à des prix accessibles pour tous les ménages.
        </p>
      </div>
    </section>
  );
}

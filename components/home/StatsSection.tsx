interface Stat {
  cle: string;
  valeur?: string;
}

const LABELS: Record<string, { label: string; prefix?: string; suffix?: string }> = {
  stat_annees: { label: "ans d'expertise", prefix: "+", suffix: "" },
  stat_centres: { label: "centres de stockage", prefix: "", suffix: "" },
  stat_produits: { label: "produits stratégiques", prefix: "+", suffix: "" },
  stat_importations: { label: "d'importations annuelles", prefix: "", suffix: "" },
};

export default function StatsSection({ stats }: { stats: Stat[] }) {
  const items = stats.length > 0
    ? stats
    : [
        { cle: "stat_annees", valeur: "62" },
        { cle: "stat_centres", valeur: "17" },
        { cle: "stat_produits", valeur: "4" },
        { cle: "stat_importations", valeur: "1000MD" },
      ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="section-title">L&#39;OCT en chiffres</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((s) => {
            const meta = LABELS[s.cle] ?? { label: s.cle, prefix: "", suffix: "" };
            return (
              <div key={s.cle} className="text-center p-8 rounded-2xl bg-gradient-to-br from-red-50 to-red-100 border border-red-100">
                <div className="text-4xl md:text-5xl font-bold text-oct-red mb-2">
                  {meta.prefix}{s.valeur}{meta.suffix}
                </div>
                <div className="text-oct-gray-dark font-medium text-sm">{meta.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

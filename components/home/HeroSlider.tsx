"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: string;
  titre_fr?: string;
  sous_titre_fr?: string;
  image: string;
  lien?: string;
}

const FALLBACK_SLIDES: Slide[] = [
  { id: "1", titre_fr: "Actualités OCT", sous_titre_fr: "Restez informé de nos dernières nouvelles", image: "", lien: "/actualites" },
  { id: "2", titre_fr: "Devenir fournisseur", sous_titre_fr: "Rejoignez notre réseau de fournisseurs partenaires", image: "", lien: "/fournisseurs" },
  { id: "3", titre_fr: "Potentiel commercial tunisien", sous_titre_fr: "Découvrez les opportunités d'affaires avec l'OCT", image: "", lien: "/nos-activites" },
];

const BG_COLORS = ["bg-oct-red", "bg-red-800", "bg-gray-800"];

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const items = slides.length > 0 ? slides : FALLBACK_SLIDES;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items.length]);

  const prev = () => setCurrent((c) => (c - 1 + items.length) % items.length);
  const next = () => setCurrent((c) => (c + 1) % items.length);

  const slide = items[current];

  return (
    <div className="relative h-[520px] overflow-hidden">
      {/* Background */}
      <div className={`absolute inset-0 ${BG_COLORS[current % BG_COLORS.length]} transition-colors duration-700`}>
        {slide.image && (
          <img
            src={`http://172.20.200.10${slide.image}`}
            alt={slide.titre_fr ?? ""}
            className="w-full h-full object-cover opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex items-center">
        <div className="max-w-xl text-white animate-slide-up">
          {slide.titre_fr && (
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{slide.titre_fr}</h1>
          )}
          {slide.sous_titre_fr && (
            <p className="text-lg text-gray-200 mb-8">{slide.sous_titre_fr}</p>
          )}
          {slide.lien && (
            <Link href={slide.lien} className="bg-white text-oct-red hover:bg-red-50 font-semibold px-8 py-3 rounded-xl transition-colors inline-block">
              Découvrir
            </Link>
          )}
        </div>
      </div>

      {/* Controls */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors">
        <ChevronLeft size={20} />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 hover:bg-white/40 text-white rounded-full flex items-center justify-center transition-colors">
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-white w-6" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { Facebook, Mail, Phone, MapPin } from "lucide-react";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-oct-red rounded-full flex items-center justify-center">
                <span className="text-white font-bold">OCT</span>
              </div>
              <div>
                <div className="text-white font-bold">Office du Commerce</div>
                <div className="text-gray-400 text-xs">de la Tunisie</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Acteur clé dans la promotion du commerce national et international depuis 1962.
            </p>
            <div className="flex gap-3">
              <a href="https://facebook.com/oct.gov.tn" target="_blank" rel="noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-oct-red rounded-lg flex items-center justify-center transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* OCT */}
          <div>
            <h3 className="text-white font-semibold mb-4">OCT</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "À propos de l'OCT", href: "/oct/a-propos" },
                { label: "Gouvernance", href: "/oct/gouvernance" },
                { label: "Notre mission", href: "/oct/notre-mission" },
                { label: "Organigramme", href: "/oct/organigramme" },
                { label: "Nos participations", href: "/oct/nos-participations" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white hover:pl-1 transition-all">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Activités & Produits */}
          <div>
            <h3 className="text-white font-semibold mb-4">Nos activités</h3>
            <ul className="space-y-2 text-sm mb-6">
              {["Importation", "Stockage", "Conditionnement", "Distribution", "Matériel roulant"].map((a) => (
                <li key={a}><Link href="/nos-activites" className="hover:text-white hover:pl-1 transition-all">{a}</Link></li>
              ))}
            </ul>
            <h3 className="text-white font-semibold mb-4">Nos produits</h3>
            <ul className="space-y-2 text-sm">
              {["Sucre", "Café", "Riz", "Thé", "Produits conjoncturels"].map((p) => (
                <li key={p}><Link href="/nos-produits" className="hover:text-white hover:pl-1 transition-all">{p}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex gap-2"><MapPin size={16} className="text-oct-red mt-0.5 shrink-0" /><span>Avenue Habib Bourguiba, Tunis 1000</span></li>
              <li className="flex gap-2"><Phone size={16} className="text-oct-red shrink-0" /><a href="tel:+21671000000" className="hover:text-white">+216 71 000 000</a></li>
              <li className="flex gap-2"><Mail size={16} className="text-oct-red shrink-0" /><a href="mailto:contact@oct.gov.tn" className="hover:text-white">contact@oct.gov.tn</a></li>
            </ul>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} Office du Commerce de la Tunisie. Tous droits réservés.</span>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-gray-300">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-gray-300">Confidentialité</Link>
            <Link href="/plan-du-site" className="hover:text-gray-300">Plan du site</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";

const nav = [
  {
    label: "OCT",
    children: [
      { label: "À propos", href: "/oct/a-propos" },
      { label: "Gouvernance", href: "/oct/gouvernance" },
      { label: "Notre mission", href: "/oct/notre-mission" },
      { label: "Organigramme", href: "/oct/organigramme" },
      { label: "Nos participations", href: "/oct/nos-participations" },
    ],
  },
  { label: "Nos activités", href: "/nos-activites" },
  { label: "Nos produits", href: "/nos-produits" },
  {
    label: "Centre de ressources",
    children: [
      { label: "FAQ", href: "/faq" },
      { label: "Liens utiles", href: "/liens-utiles" },
    ],
  },
  { label: "Actualités", href: "/actualites" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-oct-red text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="tel:+21671000000" className="flex items-center gap-1.5 hover:text-red-100 transition-colors">
              <Phone size={13} />
              <span>+216 71 000 000</span>
            </a>
            <a href="mailto:contact@oct.gov.tn" className="flex items-center gap-1.5 hover:text-red-100 transition-colors">
              <Mail size={13} />
              <span>contact@oct.gov.tn</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/avis-appels-offres" className="hover:text-red-100 transition-colors">Avis & Appels d&#39;offres</Link>
            <span className="text-red-300">|</span>
            <Link href="/mediateque" className="hover:text-red-100 transition-colors">Médiathèque</Link>
            <span className="text-red-300">|</span>
            <div className="flex gap-2">
              <button className="font-semibold hover:text-red-100">FR</button>
              <span className="text-red-300">/</span>
              <button className="hover:text-red-100">AR</button>
              <span className="text-red-300">/</span>
              <button className="hover:text-red-100">EN</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-oct-red rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">OCT</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-oct-red font-bold text-lg leading-tight">Office du Commerce</div>
              <div className="text-oct-gray-dark text-xs">de la Tunisie</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <div key={item.label} className="relative group">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-oct-text hover:text-oct-red font-medium transition-colors rounded-lg hover:bg-red-50"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button className="px-4 py-2 text-oct-text hover:text-oct-red font-medium transition-colors rounded-lg hover:bg-red-50 flex items-center gap-1">
                    {item.label}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                  </button>
                )}
                {item.children && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-oct-text hover:text-oct-red hover:bg-red-50 first:rounded-t-xl last:rounded-b-xl transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/contact" className="ml-4 btn-primary text-sm py-2 px-4">
              Contactez-nous
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button className="lg:hidden p-2 text-oct-text" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4">
            {nav.map((item) => (
              <div key={item.label}>
                {item.href ? (
                  <Link href={item.href} className="block py-3 text-oct-text font-medium border-b border-gray-50">
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className="flex items-center justify-between w-full py-3 text-oct-text font-medium border-b border-gray-50"
                    >
                      {item.label}
                      <ChevronDown size={16} className={openDropdown === item.label ? "rotate-180" : ""} />
                    </button>
                    {openDropdown === item.label && item.children && (
                      <div className="pl-4 pb-2">
                        {item.children.map((child) => (
                          <Link key={child.href} href={child.href} className="block py-2 text-sm text-oct-gray-dark hover:text-oct-red">
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

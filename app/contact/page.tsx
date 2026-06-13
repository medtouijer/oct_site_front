"use client";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ nom: "", email: "", sujet: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-oct-gray">
      <div className="bg-oct-red py-14">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="text-red-200 text-sm mb-3">
            <Link href="/" className="hover:text-white">Accueil</Link> / <span className="text-white">Contact</span>
          </nav>
          <h1 className="text-4xl font-bold text-white">Contactez-nous</h1>
          <p className="text-red-100 mt-2">Notre équipe est à votre disposition</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Infos */}
          <div className="space-y-5">
            {[
              { icon: <MapPin size={20} />, title: "Adresse", content: "Avenue Habib Bourguiba\nTunis 1000, Tunisie" },
              { icon: <Phone size={20} />, title: "Téléphone", content: "+216 71 000 000" },
              { icon: <Mail size={20} />, title: "Email", content: "contact@oct.gov.tn" },
              { icon: <Clock size={20} />, title: "Horaires", content: "Lundi - Vendredi\n08h30 - 17h00" },
            ].map((info) => (
              <div key={info.title} className="bg-white rounded-2xl p-5 flex gap-4 shadow-sm">
                <div className="w-10 h-10 bg-red-50 text-oct-red rounded-xl flex items-center justify-center shrink-0">{info.icon}</div>
                <div>
                  <div className="font-semibold text-oct-text text-sm mb-1">{info.title}</div>
                  <div className="text-oct-gray-dark text-sm whitespace-pre-line">{info.content}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-2">
            {sent ? (
              <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-oct-text mb-2">Message envoyé !</h3>
                <p className="text-oct-gray-dark">Nous vous répondrons dans les meilleurs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-sm space-y-5">
                <h2 className="text-2xl font-bold text-oct-text mb-6">Envoyer un message</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-oct-text mb-1.5">Nom complet *</label>
                    <input type="text" required value={form.nom} onChange={e => setForm({...form, nom: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-oct-border focus:outline-none focus:border-oct-red text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-oct-text mb-1.5">Email *</label>
                    <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-oct-border focus:outline-none focus:border-oct-red text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-oct-text mb-1.5">Sujet *</label>
                  <input type="text" required value={form.sujet} onChange={e => setForm({...form, sujet: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-oct-border focus:outline-none focus:border-oct-red text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-oct-text mb-1.5">Message *</label>
                  <textarea required rows={6} value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-oct-border focus:outline-none focus:border-oct-red text-sm resize-none" />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  <Send size={16} />
                  Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

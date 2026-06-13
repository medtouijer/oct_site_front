"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "@apollo/client"
import { CREATE_APPEL, UPDATE_APPEL } from "@/lib/adminQueries"

interface Props {
  initial?: {
    id?: string
    reference?: string
    titre_fr?: string
    titre_ar?: string
    description_fr?: string
    description_ar?: string
    categorie?: string
    date_publication?: string
    date_limite?: string
    statut?: string
    fichier?: string
  }
}

export default function AppelOffreForm({ initial = {} }: Props) {
  const router = useRouter()
  const isEdit = !!initial.id

  const [form, setForm] = useState({
    reference: initial.reference ?? "",
    titre_fr: initial.titre_fr ?? "",
    titre_ar: initial.titre_ar ?? "",
    description_fr: initial.description_fr ?? "",
    description_ar: initial.description_ar ?? "",
    categorie: initial.categorie ?? "",
    date_publication: initial.date_publication ?? new Date().toISOString().split("T")[0],
    date_limite: initial.date_limite ?? "",
    statut: initial.statut ?? "en_cours",
    fichier: initial.fichier ?? "",
  })

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [createAppel] = useMutation(CREATE_APPEL)
  const [updateAppel] = useMutation(UPDATE_APPEL)

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")
    try {
      const input = { ...form, date_limite: form.date_limite || null }
      if (isEdit) {
        await updateAppel({ variables: { id: initial.id, input } })
      } else {
        await createAppel({ variables: { input } })
      }
      router.push("/admin/appels-offres")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erreur lors de la sauvegarde")
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Référence *</label>
            <input
              required
              value={form.reference}
              onChange={(e) => set("reference", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C0272D]/30"
              placeholder="AO-2026-001"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Statut *</label>
            <select
              required
              value={form.statut}
              onChange={(e) => set("statut", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
            >
              <option value="en_cours">En cours</option>
              <option value="cloture">Clôturé</option>
              <option value="annule">Annulé</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Titre (français) *</label>
          <input
            required
            value={form.titre_fr}
            onChange={(e) => set("titre_fr", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C0272D]/30"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">العنوان بالعربية</label>
          <input
            dir="rtl"
            value={form.titre_ar}
            onChange={(e) => set("titre_ar", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Description (français)</label>
          <textarea
            rows={4}
            value={form.description_fr}
            onChange={(e) => set("description_fr", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Date de publication *</label>
            <input
              required
              type="date"
              value={form.date_publication}
              onChange={(e) => set("date_publication", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Date limite</label>
            <input
              type="date"
              value={form.date_limite}
              onChange={(e) => set("date_limite", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Catégorie</label>
          <input
            value={form.categorie}
            onChange={(e) => set("categorie", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">URL du fichier (PDF)</label>
          <input
            value={form.fichier}
            onChange={(e) => set("fichier", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
            placeholder="https://…"
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 bg-[#C0272D] text-white text-sm font-medium rounded-lg hover:bg-[#a81f24] transition disabled:opacity-60"
        >
          {saving ? "Enregistrement…" : isEdit ? "Mettre à jour" : "Créer"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 bg-white border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 transition"
        >
          Annuler
        </button>
      </div>
    </form>
  )
}

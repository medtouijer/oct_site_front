"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "@apollo/client"
import { CREATE_ACTUALITE, UPDATE_ACTUALITE } from "@/lib/adminQueries"

interface Props {
  initial?: {
    id?: string
    titre_fr?: string
    titre_ar?: string
    description_fr?: string
    description_ar?: string
    contenu_fr?: string
    contenu_ar?: string
    image?: string
    categorie?: string
    date_publication?: string
    publie?: boolean
  }
}

const CATEGORIES = ["Général", "Commerce", "Importation", "Exportation", "Réglementation", "Événement"]

export default function ActualiteForm({ initial = {} }: Props) {
  const router = useRouter()
  const isEdit = !!initial.id

  const [form, setForm] = useState({
    titre_fr: initial.titre_fr ?? "",
    titre_ar: initial.titre_ar ?? "",
    description_fr: initial.description_fr ?? "",
    description_ar: initial.description_ar ?? "",
    contenu_fr: initial.contenu_fr ?? "",
    contenu_ar: initial.contenu_ar ?? "",
    image: initial.image ?? "",
    categorie: initial.categorie ?? "Général",
    date_publication: initial.date_publication ?? new Date().toISOString().split("T")[0],
    publie: initial.publie ?? false,
  })

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [createActualite] = useMutation(CREATE_ACTUALITE)
  const [updateActualite] = useMutation(UPDATE_ACTUALITE)

  function set(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")
    try {
      if (isEdit) {
        await updateActualite({ variables: { id: initial.id, input: form } })
      } else {
        await createActualite({ variables: { input: form } })
      }
      router.push("/admin/actualites")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erreur lors de la sauvegarde")
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-medium text-gray-700 text-sm mb-2">Français</h2>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Titre *</label>
          <input
            required
            value={form.titre_fr}
            onChange={(e) => set("titre_fr", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C0272D]/30"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Description courte</label>
          <textarea
            rows={2}
            value={form.description_fr}
            onChange={(e) => set("description_fr", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C0272D]/30"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Contenu complet</label>
          <textarea
            rows={6}
            value={form.contenu_fr}
            onChange={(e) => set("contenu_fr", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C0272D]/30"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-medium text-gray-700 text-sm mb-2">عربي</h2>

        <div>
          <label className="block text-sm text-gray-600 mb-1">العنوان</label>
          <input
            dir="rtl"
            value={form.titre_ar}
            onChange={(e) => set("titre_ar", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">المحتوى</label>
          <textarea
            dir="rtl"
            rows={4}
            value={form.contenu_ar}
            onChange={(e) => set("contenu_ar", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
        <h2 className="font-medium text-gray-700 text-sm mb-2">Paramètres</h2>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Catégorie *</label>
            <select
              required
              value={form.categorie}
              onChange={(e) => set("categorie", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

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
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">URL de l&apos;image</label>
          <input
            type="url"
            value={form.image}
            onChange={(e) => set("image", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
            placeholder="https://…"
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.publie}
            onChange={(e) => set("publie", e.target.checked)}
            className="w-4 h-4 accent-[#C0272D]"
          />
          <span className="text-sm text-gray-700">Publier immédiatement</span>
        </label>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">{error}</p>
      )}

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

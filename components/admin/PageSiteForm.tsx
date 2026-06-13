"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useMutation } from "@apollo/client"
import { CREATE_PAGE, UPDATE_PAGE } from "@/lib/adminQueries"

interface Props {
  initial?: {
    id?: string
    slug?: string
    titre_fr?: string
    titre_ar?: string
    contenu_fr?: string
    contenu_ar?: string
    image?: string
    meta_description?: string
    ordre?: number
    actif?: boolean
  }
}

export default function PageSiteForm({ initial = {} }: Props) {
  const router = useRouter()
  const isEdit = !!initial.id

  const [form, setForm] = useState({
    slug: initial.slug ?? "",
    titre_fr: initial.titre_fr ?? "",
    titre_ar: initial.titre_ar ?? "",
    contenu_fr: initial.contenu_fr ?? "",
    contenu_ar: initial.contenu_ar ?? "",
    image: initial.image ?? "",
    meta_description: initial.meta_description ?? "",
    ordre: initial.ordre ?? 0,
    actif: initial.actif ?? true,
  })

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [createPage] = useMutation(CREATE_PAGE)
  const [updatePage] = useMutation(UPDATE_PAGE)

  function set(field: string, value: string | number | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")
    try {
      if (isEdit) {
        await updatePage({ variables: { id: initial.id, input: form } })
      } else {
        await createPage({ variables: { input: form } })
      }
      router.push("/admin/pages-site")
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
            <label className="block text-sm text-gray-600 mb-1">Slug (URL) *</label>
            <input
              required
              value={form.slug}
              onChange={(e) => set("slug", e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#C0272D]/30"
              placeholder="a-propos"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Ordre d&apos;affichage</label>
            <input
              type="number"
              value={form.ordre}
              onChange={(e) => set("ordre", parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
            />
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
          <label className="block text-sm text-gray-600 mb-1">Contenu (français)</label>
          <textarea
            rows={8}
            value={form.contenu_fr}
            onChange={(e) => set("contenu_fr", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">المحتوى بالعربية</label>
          <textarea
            dir="rtl"
            rows={6}
            value={form.contenu_ar}
            onChange={(e) => set("contenu_ar", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Meta description SEO</label>
          <input
            value={form.meta_description}
            onChange={(e) => set("meta_description", e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.actif}
            onChange={(e) => set("actif", e.target.checked)}
            className="w-4 h-4 accent-[#C0272D]"
          />
          <span className="text-sm text-gray-700">Page active (visible sur le site)</span>
        </label>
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

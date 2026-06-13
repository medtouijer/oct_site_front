"use client";
import { useState } from "react";
import { useMutation } from "@apollo/client";
import { SUBSCRIBE_NEWSLETTER } from "@/lib/queries";
import { Send } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [subscribe, { loading }] = useMutation(SUBSCRIBE_NEWSLETTER);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      const { data } = await subscribe({ variables: { email } });
      const res = data?.octSubscribeNewsletter;
      setMsg({ text: res.message, ok: res.success });
      if (res.success) setEmail("");
    } catch {
      setMsg({ text: "Une erreur est survenue.", ok: false });
    }
  };

  return (
    <div>
      <p className="text-sm text-gray-400 mb-3">Recevez nos dernières actualités</p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="votre@email.com"
          className="flex-1 bg-gray-800 text-white text-sm px-3 py-2 rounded-lg border border-gray-700 focus:outline-none focus:border-oct-red"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-oct-red hover:bg-oct-red-dark text-white p-2 rounded-lg transition-colors"
        >
          <Send size={16} />
        </button>
      </form>
      {msg && <p className={`mt-2 text-xs ${msg.ok ? "text-green-400" : "text-red-400"}`}>{msg.text}</p>}
    </div>
  );
}

"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api.post("/contact", form);
      setSent(true);
    } catch (err: any) {
      setError(err.message || "Could not send your message. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl mb-6">Contact us</h1>
      <p className="text-[var(--text-muted)] mb-8">
        Questions about an order, a product, or becoming a supplier? Reach out
        and we'll get back to you.
      </p>

      {sent ? (
        <div className="card-surface rounded-2xl p-6 text-center">
          <p className="font-semibold text-saffron">
            Thanks — your message has been sent!
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3"
          />
          <input
            required
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3"
          />
          <textarea
            required
            placeholder="Message"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-lg border border-[var(--border)] bg-transparent px-4 py-3"
          />
          {error && <p className="text-berbere text-sm">{error}</p>}
          <button
            disabled={busy}
            type="submit"
            className="bg-forest text-ivory px-6 py-3 rounded-full font-semibold hover:bg-saffron hover:text-ink transition-colors disabled:opacity-60"
          >
            {busy ? "Sending…" : "Send message"}
          </button>
        </form>
      )}

      <div className="mt-12 tibeb-strip mb-8" />
      <div className="grid sm:grid-cols-2 gap-6 text-sm">
        <div>
          <h3 className="font-semibold mb-1">Customer support</h3>
          <p className="text-[var(--text-muted)]">eyerusalem0201@gmail.com</p>
        </div>
        <div>
          <h3 className="font-semibold mb-1">Phone</h3>
          <p className="text-[var(--text-muted)]">+251 989188046</p>
        </div>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { useState } from "react";
import { categories } from "@/data/products";
import { EMAIL, waLink } from "@/lib/whatsapp";
import { Send, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Quote — StormGenix Enterprises" },
      { name: "description", content: "Request a quotation for school, office, church or industrial furniture. Fast response within hours." },
    ],
  }),
  component: Quote,
});

const SERVICES = [
  "School Desks",
  "School Chairs",
  "Teacher Tables",
  "Office Furniture",
  "Reception Furniture",
  "Church Furniture",
  "Boardroom Furniture",
  "Filing Cabinets",
  "Industrial Furniture",
  "Custom Furniture",
];

function Quote() {
  const [form, setForm] = useState({
    name: "", company: "", phone: "", email: "",
    category: SERVICES[0], qty: "", message: "",
  });
  const [sent, setSent] = useState(false);

  const buildMessage = () =>
    `Hello StormGenix, I'd like to request a quotation.\n\nName: ${form.name}\nCompany/School: ${form.company}\nPhone: ${form.phone}\nEmail: ${form.email}\nCategory: ${form.category}\nQuantity: ${form.qty}\n\nMessage:\n${form.message}`;

  const sendWA = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMessage()), "_blank");
    setSent(true);
  };

  const sendEmail = () => {
    const subject = encodeURIComponent(`Quote Request — ${form.category}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(buildMessage())}`;
  };

  return (
    <div className="container-x py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Get a Quote</p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold">Tell us what you need.</h1>
          <p className="mt-4 text-muted-foreground max-w-md">
            Fill in the form and our sales team will respond with pricing and lead times within hours.
          </p>
          <div className="mt-8 grid gap-4">
            {categories.slice(0, 4).map((c) => (
              <div key={c.slug} className="flex items-center gap-3 glass rounded-xl p-3">
                <img src={c.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div>
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-muted-foreground line-clamp-1">{c.blurb}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal variant="up" delay={120}>
          <form onSubmit={sendWA} className="glass-strong rounded-3xl p-6 md:p-8 glow-border space-y-4">
            <Field label="Full Name *" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field label="Company / School Name *" value={form.company} onChange={(v) => setForm({ ...form, company: v })} required />
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Phone *" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required type="tel" />
              <Field label="Email *" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required type="email" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Service / Product Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1.5 w-full rounded-xl bg-secondary border border-white/10 px-4 py-3 text-sm focus:border-brand focus:ring-2 focus:ring-brand/40 outline-none"
              >
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <Field label="Quantity" value={form.qty} onChange={(v) => setForm({ ...form, qty: v })} />
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Message *</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required rows={4}
                className="mt-1.5 w-full rounded-xl bg-secondary border border-white/10 px-4 py-3 text-sm focus:border-brand focus:ring-2 focus:ring-brand/40 outline-none resize-none"
                placeholder="Tell us about your project, timeline and delivery location..."
              />
            </div>

            {sent && (
              <p className="rounded-xl bg-brand/15 border border-brand/40 px-4 py-3 text-sm text-brand">
                ✓ Opening WhatsApp — your details have been prefilled.
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-105 transition">
                <MessageCircle className="h-4 w-4" /> Send via WhatsApp
              </button>
              <button type="button" onClick={sendEmail} className="inline-flex items-center gap-2 rounded-full border border-brand/40 px-6 py-3 text-sm font-bold hover:bg-brand/10">
                <Send className="h-4 w-4" /> Send via Email
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, required, type = "text" }: { label: string; value: string; onChange: (v: string) => void; required?: boolean; type?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl bg-secondary border border-white/10 px-4 py-3 text-sm focus:border-brand focus:ring-2 focus:ring-brand/40 outline-none transition"
      />
    </div>
  );
}

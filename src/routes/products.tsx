import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, products } from "@/data/products";
import { Reveal } from "@/components/Reveal";
import { useState } from "react";
import { quoteMessage, waLink } from "@/lib/whatsapp";
import { MessageCircle, FileText } from "lucide-react";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — StormGenix Enterprises" },
      { name: "description", content: "Browse premium school, office, church and industrial furniture from StormGenix Enterprises." },
    ],
  }),
  validateSearch: (s: Record<string, unknown>) => ({ cat: typeof s.cat === "string" ? s.cat : undefined }),
  component: ProductsPage,
});

function ProductsPage() {
  const { cat } = Route.useSearch();
  const [active, setActive] = useState<string | undefined>(cat);
  const filtered = active ? products.filter((p) => p.category === active) : products;

  return (
    <div className="container-x py-16 md:py-24">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Catalog</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold">All Products</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Premium school, office, church, boardroom and industrial furniture — engineered to last.
        </p>
      </Reveal>

      <Reveal variant="up" delay={120}>
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActive(undefined)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${!active ? "bg-brand text-primary-foreground" : "glass hover:border-brand/40"}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.slug)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${active === c.slug ? "bg-brand text-primary-foreground" : "glass hover:border-brand/40"}`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p, i) => (
          <Reveal key={p.id} variant="scale" delay={(i % 8) * 60}>
            <div className="group relative overflow-hidden rounded-2xl glass border border-white/5 hover:border-brand/40 transition-all hover:-translate-y-1">
              <Link to="/products/$id" params={{ id: p.id }} className="block">
                <div className="aspect-square overflow-hidden bg-white">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-widest text-brand">{p.code}</p>
                  <h3 className="mt-1 font-display font-semibold leading-tight">{p.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{p.description}</p>
                </div>
              </Link>
              <div className="px-4 pb-4 flex gap-2">
                <a
                  href={waLink(quoteMessage(p.name, p.code, 1))}
                  target="_blank" rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand px-3 py-2 text-xs font-bold text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-[1.03] transition"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Order Now
                </a>
                <a
                  href={waLink(quoteMessage(p.name, p.code, 1))}
                  target="_blank" rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-brand/40 px-3 py-2 text-xs font-bold hover:bg-brand/10 transition"
                >
                  <FileText className="h-3.5 w-3.5" /> Get Quote
                </a>
              </div>
            </div>
          </Reveal>
        ))}
        {filtered.length === 0 && <p className="text-muted-foreground">No products in this category yet.</p>}
      </div>
    </div>
  );
}

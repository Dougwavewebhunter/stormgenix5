import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProduct, products } from "@/data/products";
import { quoteMessage, waLink } from "@/lib/whatsapp";
import { ArrowLeft, MessageCircle, Package, Ruler, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — StormGenix Enterprises` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="container-x py-32 text-center">
      <h1 className="text-3xl font-bold">Product not found</h1>
      <Link to="/products" className="mt-4 inline-block text-brand">Back to products</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-x py-32 text-center text-muted-foreground">{error.message}</div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [qty, setQty] = useState(1);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container-x py-12 md:py-20">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-brand">
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl glass-strong glow-border bg-white">
            <img src={product.image} alt={product.name} className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105" />
          </div>
        </Reveal>

        <Reveal variant="up" delay={120}>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">{product.code}</p>
          <h1 className="mt-2 font-display text-3xl md:text-5xl font-bold leading-tight">{product.name}</h1>
          <p className="mt-4 text-muted-foreground">{product.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Spec icon={Ruler} label="Dimensions" value={product.dimensions} />
            <Spec icon={Package} label="Material" value={product.material} />
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold mb-2">Key Features</p>
            <ul className="space-y-2">
              {product.features.map((f: string) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-brand" /> {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Qty</span>
            <div className="inline-flex items-center rounded-full glass">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 hover:text-brand">−</button>
              <input
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-14 bg-transparent text-center outline-none"
              />
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 hover:text-brand">+</button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink(quoteMessage(product.name, product.code, qty))}
              target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-105 transition"
            >
              <MessageCircle className="h-4 w-4" /> Order on WhatsApp
            </a>
            <Link to="/quote" className="rounded-full border border-brand/40 px-6 py-3 text-sm font-bold hover:bg-brand/10">
              Request Quote
            </Link>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-2xl md:text-3xl font-bold">Related Products</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <Link
                key={p.id}
                to="/products/$id"
                params={{ id: p.id }}
                className="group overflow-hidden rounded-2xl glass border border-white/5 hover:border-brand/40 transition"
              >
                <div className="aspect-square overflow-hidden bg-white">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-widest text-brand">{p.code}</p>
                  <h3 className="mt-1 font-display font-semibold leading-tight line-clamp-2">{p.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Spec({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        <Icon className="h-4 w-4 text-brand" /> {label}
      </div>
      <p className="mt-1.5 text-sm font-semibold">{value}</p>
    </div>
  );
}

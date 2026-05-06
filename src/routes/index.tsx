import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, products } from "@/data/products";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Award, MessageCircle, ShieldCheck, Sparkles, Truck, Wrench } from "lucide-react";
import { generalMessage, quoteMessage, waLink } from "@/lib/whatsapp";
import { Typewriter } from "@/components/Typewriter";
import { HeroSlideshow } from "@/components/HeroSlideshow";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StormGenix Enterprises — Premium Furniture Solutions" },
      { name: "description", content: "Built To Last. Built To Lead. Premium school, office, church & industrial furniture across Zimbabwe." },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = products.filter((p) => p.featured);
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <HeroSlideshow />

        {/* floating particles */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          {[...Array(14)].map((_, i) => (
            <span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-brand/70 animate-float"
              style={{
                left: `${(i * 73) % 100}%`,
                top: `${(i * 41) % 100}%`,
                animationDelay: `${i * 0.4}s`,
                boxShadow: "0 0 12px var(--brand)",
              }}
            />
          ))}
        </div>

        <div className="container-x relative pt-16 pb-24 md:pt-28 md:pb-36 min-h-[90vh] flex flex-col justify-center">
          <Reveal variant="in">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-brand">
              <Sparkles className="h-3.5 w-3.5" /> A RhysNik Holdings Brand
            </span>
          </Reveal>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight max-w-5xl">
            <Typewriter text="STORMGENIX" speed={90} className="text-gradient-brand" cursor={false} />
            <br />
            <Typewriter text="ENTERPRISES" speed={70} delay={1100} className="text-foreground/90" />
          </h1>

          <p className="mt-6 text-lg md:text-2xl font-display text-foreground/70 max-w-2xl min-h-[2.5rem]">
            <Typewriter text="Built To Last. Built To Lead." speed={45} delay={2200} className="text-brand" />
          </p>

          <p className="mt-4 max-w-2xl text-base md:text-lg text-muted-foreground min-h-[3.5rem]">
            <Typewriter
              text="Premium School & Office Furniture Solutions for Schools, Businesses, Churches, NGOs and Institutions across Africa."
              speed={22}
              delay={3600}
            />
          </p>

          <Reveal variant="up" delay={5800}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-[1.03] transition-transform"
              >
                Shop Products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-bold border border-brand/40 hover:bg-brand/10 transition"
              >
                Request Quotation
              </Link>
              <a
                href={waLink(generalMessage())}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold border border-white/15 hover:border-brand/50 transition"
              >
                <MessageCircle className="h-4 w-4 text-brand" /> WhatsApp Us
              </a>
            </div>
          </Reveal>

          {/* stats */}
          <Reveal variant="up" delay={620}>
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl">
              {[
                { k: "500+", v: "Institutions Served" },
                { k: "10K+", v: "Pieces Delivered" },
                { k: "10+", v: "Years Experience" },
                { k: "100%", v: "Made For Africa" },
              ].map((s) => (
                <div key={s.v} className="glass rounded-2xl p-4">
                  <div className="text-2xl md:text-3xl font-display font-bold text-gradient-brand">{s.k}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TRUST MARQUEE */}
      <section className="border-y border-white/5 bg-[oklch(0.06_0.005_240)] py-6 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-12 text-sm uppercase tracking-[0.25em] text-muted-foreground">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 pr-12">
              <span>★ Schools</span><span>★ Government</span><span>★ Corporates</span>
              <span>★ NGOs</span><span>★ Churches</span><span>★ Universities</span>
              <span>★ Industrial</span><span>★ Hospitals</span>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <SectionHeader eyebrow="Our Range" title="Built for Every Space" subtitle="From classrooms to boardrooms — explore our premium furniture categories." />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} variant="up" delay={i * 80}>
              <Link
                to="/products"
                search={{ cat: c.slug } as never}
                className="group relative block overflow-hidden rounded-3xl glass-strong glow-border h-72"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-6">
                  <h3 className="font-display text-2xl font-bold">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{c.blurb}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="relative py-24 md:py-32 bg-[oklch(0.06_0.005_240)]">
        <div className="container-x">
          <Reveal>
            <SectionHeader eyebrow="Featured" title="Bestselling Solutions" subtitle="Trusted by schools, offices and institutions nationwide." />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.id} variant="scale" delay={i * 80}>
                <Link
                  to="/products/$id"
                  params={{ id: p.id }}
                  className="group block overflow-hidden rounded-2xl glass border border-white/5 hover:border-brand/40 transition-all"
                >
                  <div className="aspect-square overflow-hidden bg-white">
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] uppercase tracking-widest text-brand">{p.code}</p>
                    <h3 className="mt-1 font-display font-semibold leading-tight line-clamp-2">{p.name}</h3>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">View details</span>
                      <ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <SectionHeader eyebrow="Why StormGenix" title="The Standard for Institutional Furniture" subtitle="Eight reasons why leading institutions choose us." />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: ShieldCheck, t: "Built Strong", d: "Reinforced steel & solid hardwood construction." },
            { i: Award, t: "Trusted Quality", d: "Used by schools, government & top corporates." },
            { i: Truck, t: "Nationwide Delivery", d: "Reliable logistics across Zimbabwe & SADC." },
            { i: Wrench, t: "Custom Built", d: "Bespoke solutions tailored to your space." },
            { i: ShieldCheck, t: "Warranty Backed", d: "Industry-leading guarantee on every order." },
            { i: Award, t: "Modern Designs", d: "Contemporary aesthetics meet industrial strength." },
            { i: Truck, t: "Fast Lead Times", d: "In-stock essentials & rapid manufacturing." },
            { i: Wrench, t: "Full Service", d: "Site visits, installation & after-sales support." },
          ].map((f, i) => (
            <Reveal key={f.t} variant="up" delay={i * 60}>
              <div className="group h-full glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-[var(--shadow-glow)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand">
                  <f.i className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display font-bold text-lg">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="container-x pb-24 md:pb-32">
        <Reveal>
          <SectionHeader eyebrow="Projects" title="Spaces We've Equipped" subtitle="A glimpse into installations across schools, offices and institutions." />
        </Reveal>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {categories.slice(0, 8).map((c, i) => (
            <Reveal key={c.slug} variant="scale" delay={i * 60}>
              <div className="relative aspect-square overflow-hidden rounded-2xl glass">
                <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 text-sm font-semibold">{c.name}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative py-24 md:py-32 bg-[oklch(0.06_0.005_240)]">
        <div className="container-x">
          <Reveal>
            <SectionHeader eyebrow="Testimonials" title="Trusted Across Africa" subtitle="What schools, offices and churches say about StormGenix." />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { n: "Mrs. Chiweshe", r: "Headmistress, Hillside Primary", q: "StormGenix delivered 200 desks ahead of term — beautifully built and rock solid." },
              { n: "Mr. Moyo", r: "Operations, Hams Africa", q: "Our entire office workstations and boardroom were transformed. Premium feel, fair pricing." },
              { n: "Pastor Dube", r: "Grace Cathedral", q: "Hand-finished pews of exceptional quality. Our congregation loves them." },
            ].map((t, i) => (
              <Reveal key={t.n} variant="up" delay={i * 100}>
                <div className="h-full glass-strong rounded-2xl p-6 glow-border">
                  <div className="text-brand">★★★★★</div>
                  <p className="mt-3 text-foreground/90">"{t.q}"</p>
                  <div className="mt-5 border-t border-white/5 pt-4">
                    <p className="font-semibold">{t.n}</p>
                    <p className="text-xs text-muted-foreground">{t.r}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-x py-24 md:py-32">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl glass-strong glow-border p-10 md:p-16 text-center">
            <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Ready to <span className="text-gradient-brand">equip your space?</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Tell us about your project and our team will respond with a tailored quotation within hours.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/quote" className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)]">
                Request Quote
              </Link>
              <a
                href={waLink(quoteMessage("General Enquiry"))}
                target="_blank" rel="noreferrer"
                className="rounded-full border border-brand/40 px-6 py-3 text-sm font-bold hover:bg-brand/10"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

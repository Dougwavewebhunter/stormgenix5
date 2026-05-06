import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Award, Building2, Heart, Target, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — StormGenix Enterprises" },
      { name: "description", content: "StormGenix Enterprises is a RhysNik Holdings brand equipping schools, offices, churches and institutions across Africa." },
      { property: "og:title", content: "About StormGenix Enterprises" },
      { property: "og:description", content: "Equipping spaces. Empowering futures." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="container-x py-16 md:py-24">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">About StormGenix</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
          Equipping Spaces. <span className="text-gradient-brand">Empowering Futures.</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-3xl">
          StormGenix Enterprises is a proudly African institutional furniture brand under RhysNik Holdings.
          We design, manufacture and deliver premium furniture solutions for schools, offices, churches,
          NGOs and industrial spaces across Zimbabwe and the SADC region.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          { i: Target, t: "Our Mission", d: "To equip every African institution with durable, beautiful and affordable furniture that empowers learning, work and worship." },
          { i: Heart, t: "Our Vision", d: "To be the premier institutional furniture brand on the African continent — built to last, built to lead." },
          { i: Award, t: "Our Promise", d: "Craftsmanship, integrity and on-time delivery. Backed by a warranty you can trust." },
        ].map((v, i) => (
          <Reveal key={v.t} variant="up" delay={i * 120}>
            <div className="h-full glass rounded-2xl p-6 glow-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand">
                <v.i className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{v.t}</h3>
              <p className="mt-2 text-muted-foreground">{v.d}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal variant="up">
        <div className="mt-24 glass-strong rounded-3xl p-10 md:p-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Core Values</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { i: Building2, t: "Quality", d: "Engineered to outlast." },
              { i: Users, t: "Service", d: "Customer-first always." },
              { i: Heart, t: "Integrity", d: "Honest pricing & promises." },
              { i: Award, t: "Innovation", d: "Modern designs, modern thinking." },
            ].map((c) => (
              <div key={c.t} className="">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/15 text-brand">
                  <c.i className="h-5 w-5" />
                </div>
                <p className="mt-3 font-display font-bold">{c.t}</p>
                <p className="text-sm text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

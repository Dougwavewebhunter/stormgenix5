import { createFileRoute } from "@tanstack/react-router";
import { categories } from "@/data/products";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — StormGenix Enterprises" },
      { name: "description", content: "Recent installations: schools, offices, boardrooms, churches and industrial spaces." },
    ],
  }),
  component: Projects,
});

function Projects() {
  const gallery = [...categories, ...categories];
  return (
    <div className="container-x py-16 md:py-24">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Portfolio</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold">Spaces We've Equipped</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Selected installations across schools, offices, churches and industrial workspaces.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((c, i) => (
          <Reveal key={i} variant="scale" delay={(i % 6) * 60}>
            <div className={`group relative overflow-hidden rounded-2xl glass ${i % 5 === 0 ? "lg:row-span-2 aspect-square lg:aspect-auto lg:h-full" : "aspect-[4/3]"}`}>
              <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-80 group-hover:opacity-100 transition" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs uppercase tracking-widest text-brand">Installation</p>
                <p className="font-display text-lg font-bold">{c.name}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

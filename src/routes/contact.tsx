import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { ADDRESS, EMAIL, PHONE_DISPLAY, generalMessage, waLink } from "@/lib/whatsapp";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — StormGenix Enterprises" },
      { name: "description", content: "Get in touch with StormGenix Enterprises in Hillside, Hams Africa Workshops." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const items = [
    { i: Phone, label: "Phone", value: PHONE_DISPLAY, href: `tel:+263787384828` },
    { i: MessageCircle, label: "WhatsApp", value: PHONE_DISPLAY, href: waLink(generalMessage()) },
    { i: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
    { i: MapPin, label: "Address", value: ADDRESS },
  ];

  return (
    <div className="container-x py-16 md:py-24">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand">Contact</p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold">Let's build something together.</h1>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.label} variant="up" delay={i * 80}>
            <a
              href={it.href || "#"}
              target={it.href?.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center gap-5 glass rounded-2xl p-6 hover:border-brand/40 transition glow-border"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand">
                <it.i className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{it.label}</p>
                <p className="mt-1 font-semibold group-hover:text-brand transition">{it.value}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal variant="scale" delay={200}>
        <div className="mt-12 overflow-hidden rounded-3xl glow-border">
          <iframe
            title="StormGenix Location"
            className="w-full h-[420px] border-0 grayscale-[40%] contrast-110"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS + ", Bulawayo, Zimbabwe")}&output=embed`}
            loading="lazy"
          />
        </div>
      </Reveal>
    </div>
  );
}

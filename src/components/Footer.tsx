import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { ADDRESS, EMAIL, PHONE_DISPLAY, generalMessage, waLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5 bg-[oklch(0.06_0.005_240)]">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
      <div className="container-x py-16 grid gap-10 md:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-muted-foreground max-w-xs">
            Equipping Spaces. Empowering Futures. A RhysNik Holdings Brand.
          </p>
          <a
            href={waLink(generalMessage())}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-brand">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-brand">Home</Link></li>
            <li><Link to="/products" className="hover:text-brand">Products</Link></li>
            <li><Link to="/projects" className="hover:text-brand">Projects</Link></li>
            <li><Link to="/about" className="hover:text-brand">About</Link></li>
            <li><Link to="/quote" className="hover:text-brand">Request Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-brand">Categories</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>School Furniture</li>
            <li>Office Furniture</li>
            <li>Church Furniture</li>
            <li>Boardroom & Reception</li>
            <li>Industrial Workspaces</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-brand">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><Phone className="h-4 w-4 text-brand mt-0.5" /> {PHONE_DISPLAY}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 text-brand mt-0.5" /> {EMAIL}</li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 text-brand mt-0.5" /> {ADDRESS}</li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a href="#" className="rounded-full glass p-2 hover:text-brand"><Facebook className="h-4 w-4" /></a>
            <a href="#" className="rounded-full glass p-2 hover:text-brand"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="rounded-full glass p-2 hover:text-brand"><Linkedin className="h-4 w-4" /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} StormGenix Enterprises — A RhysNik Holdings Brand. All rights reserved.</p>
          <p>
            Website designed by{" "}
            <a href="https://www.webdevpro.tech" target="_blank" rel="noreferrer" className="text-brand hover:underline">
              www.webdevpro.tech
            </a>
            {" "}— Call / WhatsApp{" "}
            <a href="https://wa.me/27812159792" className="text-brand hover:underline">+27 81 215 9792</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

import logo from "@/assets/stormgenix-logo.png";
import { Link } from "@tanstack/react-router";

export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <span className="relative">
        <span className="absolute inset-0 rounded-full bg-brand/30 blur-md transition-opacity group-hover:opacity-100 opacity-60" />
        <img
          src={logo}
          alt="StormGenix Enterprises"
          className={`relative rounded-full ring-1 ring-brand/40 ${className}`}
        />
      </span>
      <span className="hidden sm:flex flex-col leading-tight">
        <span className="font-display text-base font-bold tracking-wide">
          STORM<span className="text-brand">GENIX</span>
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Furniture Solutions
        </span>
      </span>
    </Link>
  );
}

import { generalMessage, waLink } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export function WhatsAppFab() {
  return (
    <a
      href={waLink(generalMessage())}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-brand/50 blur-xl animate-glow-pulse" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-primary-foreground shadow-[var(--shadow-glow)] transition-transform group-hover:scale-110">
        <MessageCircle className="h-6 w-6" />
      </span>
    </a>
  );
}

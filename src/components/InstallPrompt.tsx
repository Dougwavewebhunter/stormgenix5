import { useEffect, useState } from "react";
import { Download, X, Share } from "lucide-react";
import logo from "@/assets/stormgenix-logo.png";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function InstallPrompt() {
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [show, setShow] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // @ts-expect-error iOS Safari
      window.navigator.standalone === true;
    if (standalone) return;
    if (sessionStorage.getItem("sgx-install-dismissed")) return;

    const ua = window.navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(ua) && !/crios|fxios/.test(ua);
    setIsIOS(ios);

    const handler = (e: Event) => {
      e.preventDefault();
      setEvt(e as BIPEvent);
      setTimeout(() => setShow(true), 6000);
    };
    window.addEventListener("beforeinstallprompt", handler);

    // Fallback: still show install hint after 15s (iOS or browsers that don't fire BIP)
    const t = setTimeout(() => setShow(true), 15000);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      clearTimeout(t);
    };
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-fade-up">
      <div className="glass-strong rounded-2xl p-4 shadow-2xl glow-border">
        <div className="flex items-start gap-3">
          <img src={logo} alt="StormGenix" className="h-12 w-12 rounded-xl ring-1 ring-brand/40 bg-black/40 p-1" />
          <div className="flex-1">
            <p className="text-sm font-bold">Install StormGenix App</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {isIOS && !evt
                ? "Tap the Share icon, then 'Add to Home Screen' to install."
                : "Get the full app experience — fast, offline & on your home screen."}
            </p>
            <div className="mt-3 flex gap-2">
              {evt ? (
                <button
                  onClick={async () => {
                    await evt.prompt();
                    setShow(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                >
                  <Download className="h-3.5 w-3.5" /> Install Now
                </button>
              ) : isIOS ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/15 text-brand px-3 py-1.5 text-xs font-semibold">
                  <Share className="h-3.5 w-3.5" /> Share → Add to Home Screen
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/15 text-brand px-3 py-1.5 text-xs font-semibold">
                  Use browser menu → Install App
                </span>
              )}
              <button
                onClick={() => {
                  sessionStorage.setItem("sgx-install-dismissed", "1");
                  setShow(false);
                }}
                className="rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
              >
                Not now
              </button>
            </div>
          </div>
          <button
            onClick={() => setShow(false)}
            className="rounded-full p-1 text-muted-foreground hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

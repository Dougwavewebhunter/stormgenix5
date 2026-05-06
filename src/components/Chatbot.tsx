import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { waLink, WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { products, categories } from "@/data/products";
import logo from "@/assets/stormgenix-logo.png";

type Msg = { from: "bot" | "user"; text: string };
type Step = "intro" | "name" | "phone" | "category" | "product" | "qty" | "notes" | "done";

const initial: Msg[] = [
  { from: "bot", text: "👋 Hello! I'm StormGenix Assistant — your 24/7 helper." },
  { from: "bot", text: "I can take your order or quote request and send it straight to our team on WhatsApp. May I get your details?" },
  { from: "bot", text: "What's your full name?" },
];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(initial);
  const [step, setStep] = useState<Step>("name");
  const [input, setInput] = useState("");
  const [data, setData] = useState({ name: "", phone: "", category: "", product: "", qty: "1", notes: "" });
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto open after 10s (once per session)
  useEffect(() => {
    if (sessionStorage.getItem("sgx-chat-shown")) return;
    const t = setTimeout(() => {
      setOpen(true);
      setUnread(true);
      sessionStorage.setItem("sgx-chat-shown", "1");
    }, 10000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function botSay(text: string | string[]) {
    const arr = Array.isArray(text) ? text : [text];
    arr.forEach((t, i) => {
      setTimeout(() => setMessages((m) => [...m, { from: "bot", text: t }]), 350 * (i + 1));
    });
  }

  function send(value?: string) {
    const v = (value ?? input).trim();
    if (!v && step !== "done") return;
    if (v) setMessages((m) => [...m, { from: "user", text: v }]);
    setInput("");

    switch (step) {
      case "name":
        setData((d) => ({ ...d, name: v }));
        botSay([`Nice to meet you, ${v.split(" ")[0]}! 🙌`, "What's the best phone or WhatsApp number to reach you on?"]);
        setStep("phone");
        break;
      case "phone":
        setData((d) => ({ ...d, phone: v }));
        botSay("Great. Which category are you interested in?");
        setStep("category");
        break;
      case "category":
        setData((d) => ({ ...d, category: v }));
        botSay(["Perfect choice ✅", "Which specific product? (You can type the name or pick below)"]);
        setStep("product");
        break;
      case "product":
        setData((d) => ({ ...d, product: v }));
        botSay("How many units do you need?");
        setStep("qty");
        break;
      case "qty":
        setData((d) => ({ ...d, qty: v }));
        botSay("Any extra notes? (delivery location, deadline, customisation — or type 'none')");
        setStep("notes");
        break;
      case "notes": {
        const notes = v.toLowerCase() === "none" ? "—" : v;
        const finalData = { ...data, notes };
        setData(finalData);
        botSay([
          "Awesome — sending your enquiry to our team on WhatsApp now 🚀",
          "Tap the button below to deliver your message instantly.",
        ]);
        setStep("done");
        break;
      }
      default:
        break;
    }
  }

  function buildMessage() {
    return `Hello StormGenix Enterprises 👋

I'd like to place an enquiry:

• Name: ${data.name}
• Phone: ${data.phone}
• Category: ${data.category}
• Product: ${data.product}
• Quantity: ${data.qty}
• Notes: ${data.notes}

Please get back to me with pricing & delivery. Thank you!`;
  }

  function reset() {
    setMessages(initial);
    setStep("name");
    setData({ name: "", phone: "", category: "", product: "", qty: "1", notes: "" });
  }

  // Suggestions per step
  const chips =
    step === "category"
      ? categories.map((c) => c.name)
      : step === "product"
        ? products
            .filter((p) => !data.category || categories.find((c) => c.name === data.category)?.slug === p.category)
            .slice(0, 6)
            .map((p) => p.name)
        : step === "notes"
          ? ["None"]
          : [];

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => { setOpen((o) => !o); setUnread(false); }}
        aria-label="Chat with us"
        className="fixed bottom-5 left-5 z-40 group"
      >
        <span className="absolute inset-0 rounded-full bg-brand/50 blur-xl animate-glow-pulse" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-primary-foreground shadow-[var(--shadow-glow)] transition-transform group-hover:scale-110">
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </span>
        {unread && !open && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white animate-bounce">1</span>
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 left-5 z-40 w-[calc(100vw-2.5rem)] max-w-sm animate-fade-up">
          <div className="glass-strong glow-border rounded-2xl overflow-hidden flex flex-col h-[32rem] shadow-2xl">
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b border-white/10 bg-gradient-to-r from-brand/20 to-transparent">
              <div className="relative">
                <img src={logo} alt="" className="h-10 w-10 rounded-full ring-2 ring-brand/60" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 ring-2 ring-background animate-pulse" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm flex items-center gap-1.5">StormGenix Assistant <Bot className="h-3.5 w-3.5 text-brand" /></p>
                <p className="text-[10px] text-muted-foreground">Online · Replies instantly · 24/7</p>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-1.5 hover:bg-white/10" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-[oklch(0.06_0.005_240)]">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"} animate-fade-up`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "bg-brand text-primary-foreground rounded-br-sm"
                        : "glass border border-white/10 rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Final action */}
              {step === "done" && (
                <div className="pt-2 space-y-2 animate-fade-up">
                  <a
                    href={waLink(buildMessage())}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setTimeout(reset, 1500)}
                    className="flex items-center justify-center gap-2 w-full rounded-full bg-brand px-5 py-3 text-sm font-bold text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-[1.02] transition"
                  >
                    <Send className="h-4 w-4" /> Send to WhatsApp
                  </a>
                  <button onClick={reset} className="w-full text-xs text-muted-foreground hover:text-brand">
                    Start a new chat
                  </button>
                </div>
              )}
            </div>

            {/* Quick chips */}
            {chips.length > 0 && step !== "done" && (
              <div className="px-3 pt-2 flex flex-wrap gap-1.5 border-t border-white/5 bg-[oklch(0.06_0.005_240)]">
                {chips.map((c) => (
                  <button
                    key={c}
                    onClick={() => send(c)}
                    className="rounded-full glass border border-brand/30 px-2.5 py-1 text-[11px] hover:bg-brand/15 transition"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            {step !== "done" && (
              <form
                onSubmit={(e) => { e.preventDefault(); send(); }}
                className="flex items-center gap-2 p-3 border-t border-white/10 bg-[oklch(0.06_0.005_240)]"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    step === "name" ? "Your full name…" :
                    step === "phone" ? "e.g. +263 78 …" :
                    step === "qty" ? "e.g. 50" :
                    "Type your message…"
                  }
                  autoFocus
                  className="flex-1 rounded-full glass px-4 py-2 text-sm outline-none focus:border-brand/60 border border-white/10"
                />
                <button
                  type="submit"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-primary-foreground hover:scale-105 transition"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}

            <p className="text-center text-[10px] text-muted-foreground py-1.5 bg-[oklch(0.06_0.005_240)]">
              Powered by WhatsApp · {WHATSAPP_NUMBER}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

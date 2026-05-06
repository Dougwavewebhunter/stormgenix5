import { useEffect, useRef, useState, type ReactNode } from "react";

type Variant = "up" | "in" | "scale" | "right";

const cls: Record<Variant, string> = {
  up: "animate-fade-up",
  in: "animate-fade-in",
  scale: "animate-scale-in",
  right: "animate-slide-right",
};

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`${visible ? cls[variant] : "opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

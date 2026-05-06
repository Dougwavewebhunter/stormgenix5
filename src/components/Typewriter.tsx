import { useEffect, useState, createElement, type ElementType } from "react";

export function Typewriter({
  text,
  speed = 45,
  delay = 0,
  className,
  cursor = true,
  as = "span",
  onDone,
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  cursor?: boolean;
  as?: ElementType;
  onDone?: () => void;
}) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i++;
        setOut(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
          onDone?.();
        }
      }, speed);
    }, delay);
    return () => { clearTimeout(start); clearInterval(interval); };
  }, [text, speed, delay, onDone]);

  return createElement(
    as,
    { className },
    out,
    cursor && !done ? <span className="inline-block w-[2px] h-[0.9em] bg-brand align-middle ml-1 animate-pulse" /> : null,
  );
}

"use client";

import { useEffect, useState } from "react";
import { displayMessages } from "@/content";

const sequence = [
  { floor: "3", msg: 1, dir: "up" },
  { floor: "4", msg: 4, dir: null },
  { floor: "4", msg: 0, dir: null },
  { floor: "4", msg: 2, dir: null },
  { floor: "4", msg: 1, dir: "down" },
  { floor: "2", msg: 1, dir: "down" },
  { floor: "1", msg: 4, dir: null },
  { floor: "1", msg: 3, dir: null },
] as const;

/** A demo of the hall display: cycles through real status messages. */
export default function StatusDisplay() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % sequence.length), 2200);
    return () => clearInterval(id);
  }, []);

  const s = sequence[i];
  return (
    <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-black/70 px-6 py-5 backdrop-blur" aria-hidden>
      <div className="flex w-14 shrink-0 flex-col items-center">
        <svg viewBox="0 0 12 10" className={`h-3 w-4 fill-lamp transition-opacity duration-300 ${s.dir === "up" ? "opacity-100" : "opacity-15"}`}>
          <path d="M6 0l6 10H0z" />
        </svg>
        <span key={`f-${i}`} className="lamp-glow msg-in my-1 font-dot text-5xl font-black leading-none">
          {s.floor}
        </span>
        <svg viewBox="0 0 12 10" className={`h-3 w-4 fill-lamp transition-opacity duration-300 ${s.dir === "down" ? "opacity-100" : "opacity-15"}`}>
          <path d="M6 10L0 0h12z" />
        </svg>
      </div>
      <div className="h-14 w-px bg-white/10" />
      <div className="min-w-0 overflow-hidden">
        <p className="text-[12px] text-white/60">Hall display</p>
        <p key={`m-${i}`} className="lamp-glow msg-in mt-1 truncate font-dot text-xl font-black sm:text-2xl">
          {displayMessages[s.msg]}
        </p>
      </div>
    </div>
  );
}

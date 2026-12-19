"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact, floors, nav } from "@/content";

type Dir = "up" | "down" | null;

function useLiftPosition() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<Dir>(null);
  const [scrolled, setScrolled] = useState(false);
  const indexRef = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sections = floors
      .map((f) => document.getElementById(f.id))
      .filter((el): el is HTMLElement => !!el);

    const update = () => {
      setScrolled(window.scrollY > 24);
      // The current floor is the last section whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let next = 0;
      sections.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) next = i;
      });
      if (next !== indexRef.current) {
        setDir(next > indexRef.current ? "up" : "down");
        indexRef.current = next;
        setIndex(next);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setDir(null), 1400);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return { floor: floors[index], dir, scrolled };
}

function Arrow({ dir }: { dir: Dir }) {
  // Floors go up as you scroll down the page, like a lift climbing the building.
  return (
    <span className="relative block h-4 w-3 overflow-hidden" aria-hidden>
      {dir && (
        <svg
          key={dir}
          viewBox="0 0 12 10"
          className="arrow-run absolute inset-x-0 top-[3px] h-2.5 w-3 fill-lamp"
          style={
            dir === "up"
              ? ({ "--from": "8px", "--to": "-8px" } as React.CSSProperties)
              : ({ "--from": "-8px", "--to": "8px", transform: "rotate(180deg)" } as React.CSSProperties)
          }
        >
          <path d={dir === "up" ? "M6 0l6 10H0z" : "M6 10L0 0h12z"} />
        </svg>
      )}
    </span>
  );
}

function LiftIndicator({ floor, dir }: { floor: (typeof floors)[number]; dir: Dir }) {
  return (
    <div
      className="flex items-center gap-3 rounded-full border border-transparent bg-display py-1.5 pl-3 pr-4"
      role="status"
      aria-live="polite"
      aria-label={`You are on floor ${floor.floor}, ${floor.label}`}
    >
      <Arrow dir={dir} />
      <span
        key={floor.floor}
        className="msg-in lamp-glow w-5 text-center font-dot text-xl font-black leading-none"
      >
        {floor.floor}
      </span>
      <span className="hidden text-[13px] text-white/70 sm:inline">{floor.label}</span>
    </div>
  );
}

function Dropdown({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1.5 py-2 text-[15px] text-ink/80 transition-colors hover:text-signal"
        aria-haspopup="true"
      >
        {label}
        <svg viewBox="0 0 10 6" className="h-1.5 w-2.5 fill-none stroke-current transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" strokeWidth="1.5" aria-hidden>
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>
      <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <ul className="rounded-2xl border border-steel-2 bg-white/95 p-2 shadow-[0_24px_60px_-24px_rgb(120_20_30/0.3)] backdrop-blur-xl">
          {items.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="block rounded-xl px-4 py-2.5 text-[14px] text-ink/80 transition-colors hover:bg-steel hover:text-signal"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { floor, dir, scrolled } = useLiftPosition();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-steel-2 bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center gap-6 px-5 sm:px-8">
        <Link href="#top" className="shrink-0" aria-label="EISA Lifts, back to top">
          <Image src="/logo-red.png" alt="EISA" width={900} height={182} priority className="h-6 w-auto sm:h-7" />
        </Link>

        <nav className="ml-6 hidden items-center gap-7 lg:flex" aria-label="Main">
          <Dropdown label="Lifts" items={nav.products} />
          <Dropdown label="Services" items={nav.services} />
          <a href="#about" className="py-2 text-[15px] text-ink/80 transition-colors hover:text-signal">About</a>
          <a href="#technology" className="py-2 text-[15px] text-ink/80 transition-colors hover:text-signal">Technology</a>
          <a href="#enquiry" className="py-2 text-[15px] text-ink/80 transition-colors hover:text-signal">Contact</a>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <LiftIndicator floor={floor} dir={dir} />
          <a
            href="#enquiry"
            className="hidden rounded-full bg-signal px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-signal-dark md:inline-block"
          >
            Get a quote
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-steel-2 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-76px)] overflow-y-auto bg-white px-5 pb-10 pt-4 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {floors.slice(1).map((f) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-steel-2 py-4 text-ink"
              >
                <span className="w-6 font-display text-xl text-signal">{f.floor}</span>
                <span className="display text-2xl">{f.label}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <a href="#enquiry" onClick={() => setOpen(false)} className="rounded-full bg-signal px-5 py-3 text-center font-medium text-white">
              Get a quote
            </a>
            <a href={contact.phones[0].href} className="rounded-full border border-steel-2 px-5 py-3 text-center text-ink">
              Call {contact.phones[0].label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

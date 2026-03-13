"use client";

import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Shop", href: "#shop" },
  { label: "Bundles", href: "#bundles" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-neutral-200/70 bg-white/90 backdrop-blur-md transition-shadow ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-2xl bg-brand-blushSoft ring-1 ring-brand-blush/70" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-neutral-500">
              Lazy Hair Day
            </span>
            <span className="text-[11px] text-neutral-500">
              Effortless everyday headbands
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-700 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative transition hover:text-neutral-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#shop" className="btn-primary text-xs sm:text-sm">
            Shop Now
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-sm transition hover:border-neutral-300 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="flex flex-col gap-[5px]">
            <span
              className={`h-[2px] w-4 rounded-full bg-neutral-900 transition ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] w-4 rounded-full bg-neutral-900 transition ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {open && (
        <nav className="border-t border-neutral-200 bg-white/95 px-4 pb-4 pt-2 shadow-sm md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-neutral-700">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 hover:bg-neutral-50"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#shop"
              className="btn-primary w-full justify-center"
              onClick={() => setOpen(false)}
            >
              Shop Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}


"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Primary" className="relative z-20 py-4 md:absolute md:inset-x-0 md:top-[2%] md:py-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((open) => !open)}
        className="ml-4 mr-auto grid h-10 w-10 place-items-center rounded-full border border-neutral-800/30 bg-white/80 text-neutral-900 shadow-sm backdrop-blur transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 md:hidden"
      >
        <span className="sr-only">Menu</span>
        <span className="grid gap-1.5" aria-hidden="true">
          <span className={`block h-0.5 w-5 bg-current transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-5 bg-current transition-opacity ${isOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-5 bg-current transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </span>
      </button>

      <ul
        id="mobile-navigation"
        className={`${isOpen ? "flex" : "hidden"} absolute left-4 top-full w-48 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white/95 py-2 text-sm font-medium text-neutral-800 shadow-lg backdrop-blur md:hidden`}
      >
        {site.nav.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setIsOpen(false)} className="block px-5 py-3 transition-colors hover:bg-neutral-100">{link.label}</a>
          </li>
        ))}
      </ul>

      <ul className="mx-auto hidden justify-center gap-16 text-sm font-medium text-neutral-800 md:flex">
        {site.nav.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="transition-colors hover:text-black">{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

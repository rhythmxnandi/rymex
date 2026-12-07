"use client";

import { useState } from "react";
import { site } from "@/data/site";

type NavigationLink = { label: string; href: string };

type NavbarProps = {
  links?: NavigationLink[];
};

export default function Navbar({ links = site.nav }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Primary" className="relative z-20 flex h-14 items-center mb-10 bg-black md:absolute md:inset-x-0 md:top-[2%] md:block md:h-auto md:bg-transparent md:py-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((open) => !open)}
        className="ml-5 grid h-10 w-10 place-items-center text-neutral-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
      >
        <span className="sr-only">Menu</span>
        <span className="grid gap-1.5" aria-hidden="true">
          <span className={`block h-px w-7 bg-current transition-transform ${isOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-px w-7 bg-current transition-opacity ${isOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-7 bg-current transition-transform ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </span>
      </button>

      <ul
        id="mobile-navigation"
        className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-t border-white/15 bg-black py-2 text-sm font-medium text-white shadow-lg md:hidden`}
      >
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setIsOpen(false)} className="block px-5 py-3 transition-colors hover:bg-white/10">{link.label}</a>
          </li>
        ))}
      </ul>

      <ul className="mx-auto hidden justify-center gap-16 text-sm font-medium text-neutral-800 md:flex">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="transition-colors hover:text-black">{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

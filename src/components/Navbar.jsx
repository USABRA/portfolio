"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeSwitcher from "./ThemeSwitcher";

const links = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Uses", path: "/uses" },
];

// eslint-disable-next-line react/prop-types
export default function Navbar({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative flex items-center justify-end gap-3 py-6 sm:justify-center">
      <nav
        aria-label="Main navigation"
        className="hidden rounded-full bg-white px-3 shadow-md ring-1 ring-zinc-100 sm:block dark:bg-zinc-800 dark:ring-zinc-700"
      >
        <ul className="flex text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                aria-current={link.label === active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={
                  link.label === active ? "block px-3 py-2 text-teal-500" : "block px-3 py-2 hover:text-teal-500"
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative sm:hidden">
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-md ring-1 ring-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700"
        >
          Menu {menuOpen ? "▴" : "▾"}
        </button>
        {menuOpen && (
          <ul
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute right-0 z-10 mt-2 w-40 rounded-2xl bg-white p-2 text-sm font-medium text-zinc-800 shadow-md ring-1 ring-zinc-100 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700"
          >
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  aria-current={link.label === active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={
                    link.label === active ? "block px-3 py-2 text-teal-500" : "block px-3 py-2 hover:text-teal-500"
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="sm:absolute sm:right-0">
        <ThemeSwitcher />
      </div>
    </header>
  );
}

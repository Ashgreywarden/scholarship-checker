"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The paste-a-notice tool is not in the main navigation: it is linked only at
// the bottom of the results page.
const LINKS = [
  { href: "/results", label: "Scholarships" },
  { href: "/coverage", label: "Coverage" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="band border-b border-line bg-paper">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-sm bg-brand px-4 py-3 text-paper
          focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <div className="band-inner flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
        <Link
          href="/"
          aria-label="ScholarPath home"
          className="lettering inline-flex min-h-11 items-center text-3xl"
        >
          ScholarPath
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex gap-1">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center border-b-4 px-2 pt-2 pb-1 font-display text-lg ${
                      active
                        ? "border-brand text-brand"
                        : "border-transparent text-ink hover:border-line"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

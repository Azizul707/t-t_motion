"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname === `${href}/`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm">
      <div className="container-site flex h-[68px] items-center justify-between gap-4">
        <Link
          href="/"
          prefetch={false}
          className="inline-flex min-h-[44px] items-center gap-2.5 text-text no-underline"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/brand/logo.png"
            alt={site.name}
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 object-contain"
            priority
          />
          <span className="text-base font-bold tracking-tight text-text sm:text-lg">
            {site.name}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                  active ? "text-gold" : "text-muted hover:text-text"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex">
          <a
            href={site.messenger}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Message us
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-transform active:scale-[0.98] md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <m.div
            key="mobile-menu"
            id="mobile-menu"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
            className="absolute inset-x-0 top-full border-t border-b border-border bg-surface shadow-lg md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-site flex flex-col gap-1 py-4"
            >
              {site.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium transition-transform active:scale-[0.98] ${
                      active
                        ? "bg-bg text-gold"
                        : "text-text hover:bg-bg/60 hover:text-gold"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={site.messenger}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-3 w-full"
              >
                Message us
              </a>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

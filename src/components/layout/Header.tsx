"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { navLinks, socialLinks } from "@/lib/data";
import { socialIconMap } from "@/components/ui/SocialIcons";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="hidden border-b border-border bg-dark text-white lg:block">
        <div className="container-soledad flex items-center justify-between py-2 text-xs">
          <p className="text-white/70">
            Trending: Minimal Living, Smart Tech & Global Travel Guides
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.slice(0, 4).map((link) => {
              const Icon = socialIconMap[link.label as keyof typeof socialIconMap] ?? socialIconMap.Facebook;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="text-white/70 transition hover:text-accent"
                >
                  <Icon className="h-3.5 w-3.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-b border-border">
        <div className="container-soledad flex items-center justify-between gap-4 py-4 lg:py-5">
          <Link href="/" className="group shrink-0">
            <span className="font-[family-name:var(--font-oswald)] text-3xl font-bold uppercase tracking-[0.08em] text-dark transition group-hover:text-accent lg:text-4xl">
              Soledad
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group relative text-sm font-semibold uppercase tracking-wide text-foreground transition hover:text-accent"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all group-hover:w-full" />
              </Link>
            ))}
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wide text-foreground transition hover:text-accent"
            >
              More
              <ChevronDown className="h-4 w-4" />
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Toggle search"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition hover:border-accent hover:text-accent"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition hover:border-accent hover:text-accent lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-border bg-surface"
          >
            <div className="container-soledad py-4">
              <input
                type="search"
                placeholder="Search articles..."
                className="w-full border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-accent"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-border lg:hidden"
          >
            <nav className="container-soledad flex flex-col gap-1 py-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-border/60 py-3 text-sm font-semibold uppercase tracking-wide text-foreground transition hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

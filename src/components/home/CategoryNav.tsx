"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CategoryNav() {
  const [active, setActive] = useState<string>(categories[0]);

  return (
    <section className="border-y border-border bg-surface">
      <div className="container-soledad">
        <div className="flex gap-1 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={cn(
                "relative shrink-0 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition sm:px-5 sm:text-sm",
                active === cat ? "text-accent" : "text-muted hover:text-dark",
              )}
            >
              {cat}
              {active === cat && (
                <motion.span
                  layoutId="category-underline"
                  className="absolute inset-x-2 bottom-0 h-0.5 bg-accent"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

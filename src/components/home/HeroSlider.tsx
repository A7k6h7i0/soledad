"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/lib/data";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { PostMeta } from "@/components/ui/PostMeta";

export function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const main = heroSlides[active];
  const sidePosts = heroSlides.filter((_, i) => i !== active).slice(0, 4);

  return (
    <section className="bg-white py-6 lg:py-8">
      <div className="container-soledad">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="relative overflow-hidden lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={main.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="group relative aspect-[16/10] overflow-hidden sm:aspect-[16/9]"
              >
                <Image
                  src={main.image}
                  alt={main.title}
                  fill
                  priority
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <CategoryBadge category={main.category} />
                  <Link href="#">
                    <h1 className="mt-3 font-[family-name:var(--font-oswald)] text-2xl font-semibold uppercase leading-tight text-white sm:text-3xl lg:text-4xl">
                      {main.title}
                    </h1>
                  </Link>
                  <div className="mt-3">
                    <PostMeta date={main.date} light />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 gap-2 sm:flex">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setActive((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                }
                className="flex h-10 w-10 items-center justify-center bg-white/90 text-dark transition hover:bg-accent hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setActive((prev) => (prev + 1) % heroSlides.length)}
                className="flex h-10 w-10 items-center justify-center bg-white/90 text-dark transition hover:bg-accent hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="absolute bottom-4 right-4 flex gap-1.5 sm:bottom-8 sm:right-8">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-1.5 transition-all ${i === active ? "w-8 bg-accent" : "w-3 bg-white/60"}`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-4 lg:grid-cols-1">
            {sidePosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group relative overflow-hidden"
              >
                <Link href="#" className="block">
                  <div className="relative aspect-[16/11] overflow-hidden lg:aspect-[16/10]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-110"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                      <h3 className="line-clamp-2 font-[family-name:var(--font-oswald)] text-xs font-medium uppercase leading-snug text-white sm:text-sm">
                        {post.title}
                      </h3>
                      <div className="mt-2 hidden sm:block">
                        <PostMeta date={post.date} light />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

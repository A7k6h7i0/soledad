"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { videoPosts } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PostMeta } from "@/components/ui/PostMeta";

export function VideosSection() {
  const [main, ...rest] = videoPosts;

  return (
    <section id="videos" className="border-t border-border pt-12">
      <SectionTitle title="Latest Videos" />
      <div className="grid gap-6">
          <motion.article
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="group"
          >
            <Link href="#" className="block">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={main.image}
                  alt={main.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-black/25 transition group-hover:bg-black/35" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white shadow-lg transition group-hover:scale-110">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-oswald)] text-xl font-medium uppercase leading-snug text-dark transition group-hover:text-accent">
                {main.title}
              </h3>
              <div className="mt-2">
                <PostMeta date={main.date} />
              </div>
            </Link>
          </motion.article>

          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group flex gap-3"
              >
                <Link href="#" className="relative h-20 w-28 shrink-0 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                    sizes="112px"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Play className="h-5 w-5 fill-white text-white" />
                  </span>
                </Link>
                <div>
                  <Link href="#">
                    <h3 className="line-clamp-2 font-[family-name:var(--font-oswald)] text-sm font-medium uppercase leading-snug text-dark transition group-hover:text-accent">
                      {post.title}
                    </h3>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
      </div>
    </section>
  );
}

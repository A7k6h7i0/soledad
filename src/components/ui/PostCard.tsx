"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Post } from "@/lib/types";
import { PostMeta } from "@/components/ui/PostMeta";

interface OverlayCardProps {
  post: Post;
  index?: number;
  tall?: boolean;
}

export function OverlayCard({ post, index = 0, tall }: OverlayCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group"
    >
      <Link href="#" className="block">
        <div
          className={`relative overflow-hidden ${tall ? "aspect-[4/5]" : "aspect-[16/11]"}`}
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <h3 className="font-[family-name:var(--font-oswald)] text-sm font-medium uppercase leading-snug text-white sm:text-base">
              {post.title}
            </h3>
            <div className="mt-2">
              <PostMeta date={post.date} light />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

interface ListCardProps {
  post: Post;
  index?: number;
}

export function ListCard({ post, index = 0 }: ListCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group grid gap-4 border-b border-border py-5 first:pt-0 last:border-b-0 md:grid-cols-[280px_1fr]"
    >
      <Link href="#" className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="280px"
        />
      </Link>
      <div>
        <Link href="#">
          <h3 className="font-[family-name:var(--font-oswald)] text-lg font-medium uppercase leading-snug text-dark transition group-hover:text-accent">
            {post.title}
          </h3>
        </Link>
        {post.excerpt && (
          <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
        )}
        <div className="mt-3">
          <PostMeta date={post.date} />
        </div>
      </div>
    </motion.article>
  );
}

interface GridCardProps {
  post: Post;
  index?: number;
}

export function GridCard({ post, index = 0 }: GridCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group"
    >
      <Link href="#" className="block">
        <div className="relative aspect-[16/11] overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
        <h3 className="mt-3 line-clamp-2 font-[family-name:var(--font-oswald)] text-sm font-medium uppercase leading-snug text-dark transition group-hover:text-accent">
          {post.title}
        </h3>
        <div className="mt-2">
          <PostMeta date={post.date} />
        </div>
      </Link>
    </motion.article>
  );
}

interface NumberedCardProps {
  post: Post;
  index: number;
}

export function NumberedCard({ post, index }: NumberedCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group flex gap-4 border-b border-border py-4 last:border-b-0"
    >
      <span className="font-[family-name:var(--font-oswald)] text-3xl font-bold leading-none text-border">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <Link href="#">
          <h3 className="line-clamp-2 font-[family-name:var(--font-oswald)] text-sm font-medium uppercase leading-snug text-dark transition group-hover:text-accent">
            {post.title}
          </h3>
        </Link>
        <div className="mt-2">
          <PostMeta date={post.date} />
        </div>
      </div>
    </motion.article>
  );
}

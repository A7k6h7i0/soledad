"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { latestPosts } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GridCard } from "@/components/ui/PostCard";

export function LatestPostsSection() {
  const [visible, setVisible] = useState(6);

  return (
    <section id="features" className="border-t border-border pt-12">
      <SectionTitle title="Latest Posts" />
      <div className="grid gap-6 sm:grid-cols-2">
        {latestPosts.slice(0, visible).map((post, i) => (
          <GridCard key={post.id} post={post} index={i} />
        ))}
      </div>

      {visible < latestPosts.length && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <button
            type="button"
            onClick={() => setVisible(latestPosts.length)}
            className="inline-flex min-w-[180px] items-center justify-center border-2 border-dark bg-dark px-8 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:border-accent hover:bg-accent-hover"
          >
            Load More Posts
          </button>
        </motion.div>
      )}
    </section>
  );
}

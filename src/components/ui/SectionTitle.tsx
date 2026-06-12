"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  id?: string;
}

export function SectionTitle({ title, id }: SectionTitleProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <h2 className="section-title">{title}</h2>
    </motion.div>
  );
}

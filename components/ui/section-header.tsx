"use client";

import { motion } from "motion/react";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({ label, title, description, className = "" }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-4 md:mb-6 ${className}`}
    >
      <span className="premium-label">{label}</span>
      <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-neutral-800 dark:text-neutral-50">
        <span className="bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800 dark:from-white dark:via-neutral-200 dark:to-white bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-sm md:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

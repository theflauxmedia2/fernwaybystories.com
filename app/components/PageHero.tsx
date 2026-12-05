"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { easeLuxury, easeOutSoft } from "@/lib/motion";
import { useLiteMotion } from "@/lib/use-lite-motion";

type PageHeroProps = {
  label: ReactNode;
  title: string;
  /** Descriptive line rendered inside the <h1>, below the display title */
  subtitle?: string;
  /** Extra class on the <h1>, e.g. a smaller size for long blog titles */
  titleClassName?: string;
};

export default function PageHero({ label, title, subtitle, titleClassName }: PageHeroProps) {
  const reduced = useReducedMotion();
  const lite = useLiteMotion();

  return (
    <section className="page-hero relative flex flex-col items-center justify-end overflow-hidden text-center">
      <motion.div
        className="relative z-[1] flex flex-col items-center gap-4 px-6 pb-2"
        initial={reduced ? false : { opacity: 0, y: lite ? 12 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: lite ? 0.45 : 0.85,
          ease: lite ? easeOutSoft : easeLuxury,
        }}
      >
        <div className="divider mx-auto" style={{ opacity: 0.85 }} />
        <p className="section-label page-hero-label">{label}</p>
        <h1 className={titleClassName ? `page-hero-title ${titleClassName}` : "page-hero-title"}>
          {title}
          {subtitle ? " " : null}
          {subtitle ? <span className="page-hero-subtitle">{subtitle}</span> : null}
        </h1>
      </motion.div>
    </section>
  );
}

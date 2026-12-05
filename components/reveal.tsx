"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Restrained scroll reveal (§17). Opacity plus a short rise only; disabled
 * entirely when the visitor prefers reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  ariaLive,
  ariaAtomic,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
  ariaLive?: "off" | "polite" | "assertive";
  ariaAtomic?: boolean;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    const Tag = as;
    return (
      <Tag className={className} aria-live={ariaLive} aria-atomic={ariaAtomic}>
        {children}
      </Tag>
    );
  }

  const Component = motion[as];

  return (
    <Component
      className={className}
      aria-live={ariaLive}
      aria-atomic={ariaAtomic}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

/** Clip-based image/panel reveal used for artwork frames. */
export function RevealFrame({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}

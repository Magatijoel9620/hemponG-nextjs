"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type InsightsRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function InsightsReveal({
  children,
  className,
  delay = 0,
}: InsightsRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

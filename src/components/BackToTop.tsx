
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function BackToTop({ hideOnMobile = false }: { hideOnMobile?: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () =>
      setVisible(window.scrollY > Math.max(560, window.innerHeight * 0.7));

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <motion.a
      href="#top"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 12,
        scale: visible ? 1 : 0.92,
      }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`back-top fixed bottom-5 right-4 z-40 flex size-12 items-center justify-center rounded-full border border-white/[.12] bg-[#0a0e14]/90 text-2xl font-semibold text-white/85 shadow-2xl backdrop-blur-xl transition-all duration-200 hover:scale-110 hover:border-[var(--accent)]/50 hover:text-[var(--accent)] sm:bottom-7 sm:right-7 sm:size-14 sm:text-3xl ${
        hideOnMobile ? "max-sm:hidden" : ""
      }`}
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <span aria-hidden="true">↑</span>
    </motion.a>
  );
}

"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type ScrollStackContentType = "list" | "split" | "image" | "custom";

export interface ScrollStackItem {
  id: string;
  title: string;
  badge?: string;
  icon?: ReactNode;
  contentType: ScrollStackContentType;
  description?: string;
  listItems?: string[];
  imageUrl?: string;
  imageAlt?: string;
  buttonText?: string;
  customContent?: ReactNode;
  accent?: "lime" | "neutral";
}

interface StickyScrollStackProps {
  items: ScrollStackItem[];
  enableGlow?: boolean;
  scaleStep?: number;
  stackOffsetStep?: number;
  headerContentType?: "text-button" | "text";
  headerTitle: string;
  headerSubtitle?: string;
  headerButtonText?: string;
  headerButtonHref?: string;
  className?: string;
}

/**
 * A compact Motion-based sticky card deck, adapted for Hempon's testimonial
 * content. Cards use native sticky positioning; Motion only handles entrance
 * and restrained depth transitions. No scroll hijacking or custom scroller.
 */
export function StickyScrollStack({
  items,
  enableGlow = false,
  scaleStep = 0.035,
  stackOffsetStep = 15,
  headerContentType = "text-button",
  headerTitle,
  headerSubtitle,
  headerButtonText,
  headerButtonHref,
  className = "",
}: StickyScrollStackProps) {
  const reduceMotion = useReducedMotion();
  const safeScaleStep = Math.min(Math.max(scaleStep, 0), 0.08);
  const safeOffset = Math.min(Math.max(stackOffsetStep, 8), 24);

  return (
    <div className={`sticky-scroll-stack ${className}`}>
      <header className="sticky-scroll-stack-header">
        <div className="sticky-scroll-stack-heading">
          <span className="sticky-scroll-stack-eyebrow">Client words</span>
          <h2>{headerTitle}</h2>
          {headerSubtitle ? <p>{headerSubtitle}</p> : null}
        </div>
        {headerContentType === "text-button" && headerButtonText && headerButtonHref ? (
          <a className="sticky-scroll-stack-header-link" href={headerButtonHref}>
            {headerButtonText}<span aria-hidden="true"> ↗</span>
          </a>
        ) : null}
      </header>

      <div className="sticky-scroll-stack-track">
        {items.map((item, index) => {
          const depth = Math.min(index * safeScaleStep, 0.2);
          return (
            <div
              className="sticky-scroll-stack-step"
              key={item.id}
              data-stack-index={index}
              style={{
                top: `calc(var(--stack-start, 104px) + ${index * safeOffset}px)`,
                zIndex: index + 1,
              }}
            >
              <motion.article
                className={`sticky-scroll-stack-card ${item.accent === "lime" ? "is-lime" : "is-neutral"}`}
                style={{ ["--stack-depth" as string]: 1 - depth }}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                aria-labelledby={`testimonial-title-${item.id}`}
              >
                <div className="sticky-scroll-stack-card-head">
                  <div className="sticky-scroll-stack-card-identity">
                    {item.icon ? <span className="sticky-scroll-stack-icon">{item.icon}</span> : null}
                    <div>
                      {item.badge ? <p className="sticky-scroll-stack-badge">{item.badge}</p> : null}
                      <h3 id={`testimonial-title-${item.id}`}>{item.title}</h3>
                    </div>
                  </div>
                  <span className="sticky-scroll-stack-index" aria-hidden="true">“</span>
                </div>
                <div className="sticky-scroll-stack-card-body">
                  {item.contentType === "custom" ? item.customContent : (
                    <>
                      {item.description ? <p>{item.description}</p> : null}
                      {item.listItems?.length ? (
                        <ul>{item.listItems.map((point) => <li key={point}>{point}</li>)}</ul>
                      ) : null}
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.imageAlt ?? ""}
                          width={1200}
                          height={800}
                          sizes="(max-width: 767px) 100vw, 560px"
                          className="h-auto w-full rounded-xl object-cover"
                        />
                      ) : null}
                    </>
                  )}
                </div>
                {enableGlow ? <span className="sticky-scroll-stack-glow" aria-hidden="true" /> : null}
              </motion.article>
            </div>
          );
        })}
      </div>
    </div>
  );
}

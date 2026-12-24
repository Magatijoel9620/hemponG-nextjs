"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { products } from "@/lib/products";

export default function ProductsBentoGrid() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="products-grid" aria-label="Hempon digital products">
      {products.map((product, index) => (
        <motion.article
          key={product.slug}
          className={`products-card products-card--${product.slug}`}
          aria-labelledby={`products-card-${product.slug}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={
            prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
          }
          viewport={{ once: true, amount: 0.14 }}
          transition={{
            duration: 0.58,
            delay: prefersReducedMotion ? 0 : index * 0.065,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        >
          <Link
            href={`/products/${product.slug}`}
            className="products-card__main-link"
            aria-label={`Explore ${product.name}`}
          >
            <div className="products-card__visual">
              <Image
                src={product.image}
                alt={`${product.name} product preview`}
                fill
                priority={index === 0}
                sizes={
                  index === 0
                    ? "(max-width: 680px) 100vw, (max-width: 1023px) 50vw, 58vw"
                    : index === 1
                      ? "(max-width: 680px) 100vw, (max-width: 1023px) 50vw, 42vw"
                      : "(max-width: 680px) 100vw, (max-width: 1023px) 50vw, 34vw"
                }
                className="products-card__image object-cover"
              />
              <span className="products-card__image-scrim" aria-hidden="true" />
              <span className="products-card__category">{product.category}</span>
              <span className="products-card__open-mark" aria-hidden="true">
                ↗
              </span>
            </div>

            <div className="products-card__body">
              <div className="products-card__platform-row">
                <span className="products-card__platform">{product.platform}</span>
                <span className="products-card__detail-label">Product overview</span>
              </div>
              <h2
                id={`products-card-${product.slug}`}
                className="products-card__title"
              >
                {product.name}
              </h2>
              <p className="products-card__summary">{product.summary}</p>
              <span className="products-card__explore">
                Explore product <span aria-hidden="true">↗</span>
              </span>
            </div>
          </Link>

          <div className="products-card__actions">
            <a href={product.url} target="_blank" rel="noreferrer">
              Open product <span aria-hidden="true">↗</span>
            </a>
            <a href={product.download} target="_blank" rel="noreferrer">
              Access &amp; downloads <span aria-hidden="true">↗</span>
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import MarketingShell from "@/components/MarketingShell";
import ProductsBentoGrid from "@/components/products/ProductsBentoGrid";
import { CampaignSlot } from "@/components/campaigns/CampaignRenderer";

export const metadata: Metadata = {
  title: "Digital Products | Hempon Group",
  description:
    "Explore Hempon products for farm operations, property management, invoicing, business finance and personal productivity.",
  alternates: { canonical: "/products" },
};
export default function ProductsPage() {
  return (
    <MarketingShell>
      <section className="products-section section-shell py-12 sm:py-20">
        <div className="products-intro">
          <p className="products-eyebrow">Hempon products · Product centre</p>
          <h1 className="products-heading">
            Tools for the work{" "}
            <span>businesses do.</span>
          </h1>
          <p className="products-description">
            A growing collection of practical digital products built around real
            operational needs. Explore what each product is designed to help with,
            then visit its product page for access, downloads and guidance.
          </p>
          <div className="products-category-list" aria-label="Product categories">
            <span>Business operations</span>
            <span>Finance &amp; invoicing</span>
            <span>Productivity</span>
          </div>
        </div>

        <CampaignSlot placement="inline" />
        <ProductsBentoGrid />

        <div className="products-next-step">
          <div className="products-next-step__copy">
            <p className="products-next-step__eyebrow">Need something different?</p>
            <h2>We also build solutions around your workflow.</h2>
          </div>
          <Link href="/services" className="products-next-step__link">
            Explore services <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}

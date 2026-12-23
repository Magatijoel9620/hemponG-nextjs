import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import MarketingShell from "@/components/MarketingShell";
import DirectoryMarquee from "@/components/DirectoryMarquee";
import Reveal from "@/components/Reveal";
import { industries } from "@/lib/industries";
import { industryVisuals } from "@/lib/industry-visuals";

export const metadata: Metadata = {
  title: "Industries | Hempon Group",
  description:
    "Explore digital services and practical software pathways for professional services, agriculture, property, small business and logistics.",
  alternates: { canonical: "/industries" },
};

const industryMarqueeItems = industries.map((item) => ({
  label: item.name,
  href: `/industries/${item.slug}`,
  ariaLabel: `Explore ${item.name} industry pathway`,
}));

export default function IndustriesPage() {
  return (
    <MarketingShell>
      <section className="industry-index-page section-shell">
        <header className="industry-index-hero">
          <div className="industry-index-hero__copy">
            <p className="route-kicker">Industry pathways</p>
            <h1 className="display industry-index-hero__title">
              Start with the <span>work your industry does.</span>
            </h1>
            <p className="industry-index-hero__intro">
              Different industries have different workflows, customers and
              information needs. These pathways connect common challenges to
              relevant services and examples from our documented work.
            </p>
          </div>
          <aside className="industry-index-hero__aside">
            <span className="industry-index-hero__aside-label">
              A more useful starting point
            </span>
            <p>
              Begin with the way your operation works. From there, identify the
              right website, system, mobile app or connected workflow.
            </p>
            <Link href="/services" className="industry-index-hero__aside-link">
              Explore our capabilities <span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </header>

        <DirectoryMarquee
          ariaLabel="Browse industry pathways"
          items={industryMarqueeItems}
          variant="industries"
        />

        <div className="industry-index-grid" aria-label="Industry pathways">
          {industries.map((item, index) => {
            const visual = industryVisuals[item.slug];

            return (
              <Reveal
                key={item.slug}
                delay={Math.min(index * 0.055, 0.28)}
                distance={22}
                className="industry-index-card-reveal"
              >
                <Link
                  href={`/industries/${item.slug}`}
                  className="industry-index-card"
                  aria-label={`Explore ${item.name} pathway`}
                >
                  <div className="industry-index-card__media">
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1399px) 58vw, 680px"
                      className="industry-index-card__image"
                    />
                    <span className="industry-index-card__media-scrim" />
                    <span className="industry-index-card__visual-status">
                      {visual.status}
                    </span>
                    <span
                      className="industry-index-card__open"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>

                  <div className="industry-index-card__body">
                    <div className="industry-index-card__heading">
                      <div>
                        <p className="industry-index-card__eyebrow">
                          {visual.caption}
                        </p>
                        <h2 className="display industry-index-card__title">
                          {item.name}
                        </h2>
                      </div>
                    </div>
                    <p className="industry-index-card__summary">
                      {item.summary}
                    </p>
                    <div className="industry-index-card__footer">
                      <div className="industry-index-card__services">
                        {item.services.map((service) => (
                          <span key={service}>{service}</span>
                        ))}
                      </div>
                      <span className="industry-index-card__action">
                        Explore pathway <span aria-hidden="true">↗</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </MarketingShell>
  );
}

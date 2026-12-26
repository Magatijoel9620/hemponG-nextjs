import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import MarketingShell from "@/components/MarketingShell";
import InsightsReveal from "@/components/InsightsReveal";
import { insights, type Insight } from "@/lib/insights";
import { CampaignSlot } from "@/components/campaigns/CampaignRenderer";

export const metadata: Metadata = {
  title: "Insights | Hempon Group",
  description:
    "Perspectives on digital products, business systems, websites and practical engineering from Hempon Group.",
  alternates: { canonical: "/insights" },
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function InsightVisual({ item, featured = false }: { item: Insight; featured?: boolean }) {
  return (
    <div className={`insights-visual insights-visual--image${featured ? " is-featured" : ""}`}>
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes={featured ? "(max-width: 767px) 100vw, 48vw" : "(max-width: 679px) 100vw, (max-width: 1023px) 50vw, 33vw"}
        className="insights-visual__image"
      />
      <span className="insights-visual__image-caption">Project visual</span>
    </div>
  );
}

function TopicLinks({ item }: { item: Insight }) {
  return (
    <div className="insights-topics" aria-label="Related services">
      {item.related.map((service) => (
        <Link
          key={service}
          href={`/services/${service.toLowerCase().replaceAll(" ", "-")}`}
          className="insights-topic"
        >
          {service}
        </Link>
      ))}
    </div>
  );
}

function InsightAction({ item }: { item: Insight }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Read ${item.title} on Hempon Portfolio`}
      className="insights-card__action"
    >
      Read insight <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function InsightsPage() {
  // Farmora is the deliberate lead story; publication-date ordering applies
  // to the remaining insights rather than deciding the featured position.
  const featured =
    insights.find((item) => item.slug === "farmora") ??
    [...insights].sort((a, b) => b.date.localeCompare(a.date))[0];

  const supportingInsights = insights
    .filter((item) => item.slug !== featured.slug)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <MarketingShell>
      <section className="insights-section section-shell">
        <header className="insights-hero">
          <div className="insights-hero__heading">
            <p className="route-kicker">Insights & perspectives</p>
            <h1 className="display">
              Thinking behind <span>useful digital work.</span>
            </h1>
          </div>
          <div className="insights-hero__aside">
            <p>
              Perspectives from building digital products, business systems,
              websites and practical technology for the way organisations work.
            </p>
            <div className="insights-hero__topics" aria-label="Insight topics">
              <span>Product engineering</span>
              <span>Digital platforms</span>
              <span>Business systems</span>
            </div>
            <Link href="/case-studies" className="insights-hero__work-link">
              Explore our work <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </header>

        <InsightsReveal className="insights-feature-reveal">
          <article className="insights-feature">
            <div className="insights-feature__copy">
              <div className="insights-card__meta">
                <span className="insights-card__category">{featured.category}</span>
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              </div>
              <p className="insights-feature__eyebrow">Featured insight</p>
              <h2 className="display">{featured.title}</h2>
              <p className="insights-feature__summary">{featured.summary}</p>
              <TopicLinks item={featured} />
              <InsightAction item={featured} />
            </div>
            <div className="insights-feature__media">
              <InsightVisual item={featured} featured />
            </div>
          </article>
        </InsightsReveal>

        <CampaignSlot placement="inline" />

        <div className="insights-list-heading">
          <div>
            <p className="route-kicker">From the field</p>
            <h2 className="display">More perspectives.</h2>
          </div>
          <p>Product decisions, systems and digital experiences in practice.</p>
        </div>

        <div className="insights-grid">
          {supportingInsights.map((item, index) => (
            <InsightsReveal
              key={item.slug}
              className="insights-card-reveal"
              delay={(index % 3) * 0.055}
            >
              <article className="insights-card">
                <InsightVisual item={item} />
                <div className="insights-card__body">
                  <div className="insights-card__meta">
                    <span className="insights-card__category">{item.category}</span>
                    <time dateTime={item.date}>{formatDate(item.date)}</time>
                  </div>
                  <h3 className="display">{item.title}</h3>
                  <p className="insights-card__summary">{item.summary}</p>
                  <TopicLinks item={item} />
                  <InsightAction item={item} />
                </div>
              </article>
            </InsightsReveal>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}

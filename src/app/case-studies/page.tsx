import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import MarketingShell from "@/components/MarketingShell";
import DirectoryMarquee from "@/components/DirectoryMarquee";
import { caseStudies } from "@/lib/case-studies";
import { CampaignSlot } from "@/components/campaigns/CampaignRenderer";

export const metadata: Metadata = {
  title: "Selected Work | Hempon Group",
  description:
    "Explore documented Hempon Group projects across business software, websites and workflow automation.",
  alternates: { canonical: "/case-studies" },
};

const projectMarqueeItems = caseStudies.map((item) => ({
  label: item.title,
  href: `/case-studies/${item.slug}`,
  ariaLabel: `View ${item.title} project`,
}));

export default function CaseStudiesPage() {
  return (
    <MarketingShell>
      <section className="case-studies-index-page section-shell py-12 sm:py-20">
        <p className="route-kicker">Our work · Project highlights</p>
        <h1 className="display mt-5 max-w-5xl text-5xl leading-[.94] sm:text-6xl md:text-8xl">
          Real work, <span className="text-white/25">clearly explained.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
          Explore the problem context, product or website approach, and
          documented capabilities behind selected Hempon projects. We do not
          use invented performance figures or imply results that have not been
          measured.
        </p>

        <DirectoryMarquee
          ariaLabel="Browse selected projects"
          items={projectMarqueeItems}
          variant="projects"
        />

        <CampaignSlot placement="inline" />

        <div className="case-study-index-grid">
          {caseStudies.map((item) => {
            const cover = item.gallery[0];
            return (
              <article key={item.slug} className="case-study-index-card">
                <Link
                  href={`/case-studies/${item.slug}`}
                  className="case-study-index-card__media"
                  aria-label={`View ${item.title} project`}
                >
                  {cover && (
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 60vw"
                      className="case-study-index-card__image"
                    />
                  )}
                  <span className="case-study-index-card__scrim" />
                  <span className="case-study-index-card__category">
                    {item.category}
                  </span>
                  <span className="case-study-index-card__open" aria-hidden="true">
                    ↗
                  </span>
                </Link>

                <div className="case-study-index-card__content">
                  <h2 className="case-study-index-card__title">{item.title}</h2>
                  <p className="case-study-index-card__summary">{item.summary}</p>
                  <Link
                    href={`/case-studies/${item.slug}`}
                    className="case-study-index-card__action"
                  >
                    View project <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="route-panel mt-10 rounded-[26px] p-6 sm:p-8">
          <p className="route-kicker">Have a similar challenge?</p>
          <h2 className="display mt-3 text-2xl sm:text-3xl">
            Let’s talk about the work behind it.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
            We can help identify a practical direction for your business, team
            or product.
          </p>
          <Link
            href="/services"
            className="arrow-push mt-6 inline-flex min-h-11 items-center text-sm font-bold text-[var(--accent)]"
          >
            Explore services <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </MarketingShell>
  );
}

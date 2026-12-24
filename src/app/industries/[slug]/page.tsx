import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarketingShell from "@/components/MarketingShell";
import Reveal from "@/components/Reveal";
import ProjectEnquiryCTA from "@/components/ProjectEnquiryCTA";
import WhatsAppEnquiryLink from "@/components/WhatsAppEnquiryLink";
import { getIndustry, industries } from "@/lib/industries";
import { industryVisuals } from "@/lib/industry-visuals";
import { caseStudies } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) return {};

  return {
    title: `${item.name} Solutions | Hempon Group`,
    description: item.summary,
    alternates: { canonical: `/industries/${item.slug}` },
    openGraph: {
      title: `${item.name} | Hempon Group`,
      description: item.summary,
      images: industryVisuals[item.slug]
        ? [{ url: industryVisuals[item.slug].src }]
        : undefined,
    },
  };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const item = getIndustry(slug);
  if (!item) notFound();

  const visual = industryVisuals[item.slug];
  const studies = caseStudies.filter((study) =>
    item.caseStudies.includes(study.slug),
  );

  return (
    <MarketingShell>
      <article className="industry-detail-page section-shell">
        <Link href="/industries" className="industry-detail-breadcrumb">
          <span aria-hidden="true">←</span> All industries
        </Link>

        <section className="industry-detail-hero">
          <header className="industry-detail-hero__copy">
            <p className="route-kicker">Industry pathway · Hempon Group</p>
            <h1 className="display industry-detail-hero__title">{item.name}</h1>
            <p className="industry-detail-hero__context">{item.context}</p>
            <div className="industry-detail-hero__signals">
              <span>Workflow-led planning</span>
              <span>Responsive digital delivery</span>
            </div>
          </header>

          <figure className="industry-detail-hero__media">
            <Image
              src={visual.src}
              alt={visual.alt}
              fill
              priority
              sizes="(max-width: 899px) 100vw, 50vw"
              className="industry-detail-hero__image"
            />
            <span className="industry-detail-hero__media-scrim" />
            <span className="industry-detail-hero__media-status">
              {visual.status}
            </span>
            <figcaption className="industry-detail-hero__media-caption">
              {visual.caption}
            </figcaption>
          </figure>
        </section>

        <section className="industry-detail-needs" aria-label="Industry needs and capabilities">
          <Reveal distance={18} className="industry-detail-panel-reveal">
            <div className="industry-detail-panel industry-detail-needs-panel">
              <div className="industry-detail-panel__heading">
                <p className="route-kicker">Common needs</p>
                <h2 className="display">What the work needs to support.</h2>
              </div>
              <ul className="industry-detail-needs-list">
                {item.needs.map((need) => (
                  <li key={need}>
                    <span aria-hidden="true">↗</span>
                    {need}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} distance={18} className="industry-detail-panel-reveal">
            <div className="industry-detail-panel industry-detail-capabilities-panel">
              <div className="industry-detail-panel__heading">
                <p className="route-kicker">Relevant capabilities</p>
                <h2 className="display">The tools and services behind it.</h2>
              </div>
              <div className="industry-detail-capabilities">
                {item.services.map((service) => (
                  <Link
                    key={service}
                    href={`/services/${service.toLowerCase().replaceAll(" ", "-")}`}
                    className="industry-detail-capability"
                  >
                    {service} <span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
              <p className="industry-detail-capabilities-note">
                The right scope depends on your operation. We shape each
                project around the actual workflow rather than forcing a
                standard package.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="industry-detail-experience">
          <div className="industry-detail-section-heading">
            <div>
              <p className="route-kicker">Related experience</p>
              <h2 className="display">Work connected to this pathway.</h2>
            </div>
            <Link href="/case-studies" className="industry-detail-all-work">
              View all work <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="industry-detail-work-grid">
            {item.work.map((work, index) => (
              <Reveal
                key={work}
                delay={Math.min(index * 0.05, 0.2)}
                distance={16}
                className="industry-detail-work-reveal"
              >
                <div className="industry-detail-work-card">
                  <span className="industry-detail-work-card__signal" aria-hidden="true">
                    <span />
                  </span>
                  <h3 className="display">{work}</h3>
                  <p>Explore the relevant product or project material.</p>
                </div>
              </Reveal>
            ))}
          </div>

          {studies.length > 0 && (
            <div className="industry-detail-studies-grid">
              {studies.map((study, index) => {
                const cover = study.gallery[0];

                return (
                  <Reveal
                    key={study.slug}
                    delay={Math.min(index * 0.06, 0.24)}
                    distance={18}
                    className="industry-detail-study-reveal"
                  >
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="industry-detail-study-card"
                    >
                      <div className="industry-detail-study-card__media">
                        {cover && (
                          <Image
                            src={cover.src}
                            alt={cover.alt}
                            fill
                            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 42vw"
                            className="industry-detail-study-card__image"
                          />
                        )}
                        <span className="industry-detail-study-card__scrim" />
                        <span className="industry-detail-study-card__label">
                          Project
                        </span>
                      </div>
                      <div className="industry-detail-study-card__body">
                        <h3 className="display">{study.title}</h3>
                        <p>{study.summary}</p>
                        <span>
                          View project <span aria-hidden="true">↗</span>
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          )}
        </section>

        <section className="industry-detail-cta">
          <div className="industry-detail-cta__copy">
            <p className="route-kicker">Talk through your operation</p>
            <h2 className="display">What would a better workflow look like?</h2>
            <p>
              Tell us what needs to work better and we’ll help identify a
              sensible next step.
            </p>
          </div>
          <div className="industry-detail-cta__actions">
            <ProjectEnquiryCTA
              service={item.services[0]}
              source="industry_detail"
              className="route-link route-link-primary"
            >
              Let’s explore your options
            </ProjectEnquiryCTA>
            <WhatsAppEnquiryLink
              service={`${item.name} solutions`}
              source="industry_page"
            >
              Ask us on WhatsApp
            </WhatsAppEnquiryLink>
          </div>
        </section>
      </article>
    </MarketingShell>
  );
}

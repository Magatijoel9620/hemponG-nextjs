import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarketingShell from "@/components/MarketingShell";
import ProjectEnquiryCTA from "@/components/ProjectEnquiryCTA";
import WhatsAppEnquiryLink from "@/components/WhatsAppEnquiryLink";
import Reveal from "@/components/Reveal";
import { getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

const approachStages = ["Understand", "Shape", "Build", "Validate"];

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: `${service.name} | ${service.eyebrow} in Kenya`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | Hempon Group`,
      description: service.summary,
      images: [service.image],
    },
  };
}

function resolveRelatedProject(label: string) {
  const value = label.toLowerCase();
  if (value.includes("farmora")) return "farmora";
  if (value.includes("landlord")) return "landlord-ledger";
  if (value.includes("invoice")) return "invoiceeasy";
  if (value.includes("finai")) return "finai";
  if (value.includes("kanyi")) return "kanyi-advocates";
  if (value.includes("google")) return "google-sheets-automation";
  return null;
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <MarketingShell>
      <section className="service-detail-section section-shell">
        <Link href="/services" className="service-detail-back-link">
          ← All services
        </Link>

        <div className="service-detail-hero">
          <div className="service-detail-hero__copy">
            <p className="route-kicker">{service.eyebrow} · Hempon services</p>
            <h1 className="display">{service.headline}</h1>
            <p className="service-detail-hero__summary">{service.summary}</p>
            <div className="service-detail-hero__actions">
              <ProjectEnquiryCTA
                service={service.name}
                className="route-link route-link-primary"
              >
                Let’s talk about your needs
              </ProjectEnquiryCTA>
              <WhatsAppEnquiryLink service={service.name} source="service_page">
                Ask us on WhatsApp
              </WhatsAppEnquiryLink>
              <Link href="/products" className="route-link route-link-secondary">
                Explore our products
              </Link>
            </div>
          </div>

          <aside className="service-detail-hero__aside">
            <figure className="service-detail-hero__visual">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 43vw"
                className="service-detail-hero__image"
              />
              <span className="service-detail-hero__visual-scrim" aria-hidden="true" />
              <figcaption>{service.imageCaption}</figcaption>
            </figure>
            <div className="route-panel service-detail-fit">
              <p className="route-kicker">A good fit when</p>
              <p>{service.fit}</p>
            </div>
          </aside>
        </div>

        <div className="mt-16 route-bento-grid magic-bento-grid service-detail-outcomes md:mt-24">
          <div className="route-panel rounded-[26px] p-6 sm:p-8">
            <p className="route-kicker">What this should improve</p>
            <h2 className="display mt-3 text-3xl">Useful outcomes.</h2>
            <ul className="mt-6 space-y-4">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 text-sm leading-6 text-white/65">
                  <span className="text-[var(--accent)]">✳</span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="route-panel rounded-[26px] p-6 sm:p-8">
            <p className="route-kicker">What a project can include</p>
            <h2 className="display mt-3 text-3xl">Possible deliverables.</h2>
            <ul className="mt-6 space-y-4">
              {service.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex gap-3 text-sm leading-6 text-white/65">
                  <span className="text-[var(--accent)]">—</span>
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="service-detail-examples" aria-labelledby="service-examples-heading">
          <header className="service-detail-section-heading">
            <div>
              <p className="route-kicker">Related work</p>
              <h2 id="service-examples-heading" className="display">Relevant work in practice.</h2>
            </div>
            <p>Selected examples that show how this kind of work can take shape.</p>
          </header>
          <div className="service-detail-examples__grid">
            {service.examples.map((example, index) => (
              <Reveal key={example.title} delay={index * 0.08} className="service-detail-example-reveal">
                <article className="service-detail-example-card">
                  <div className="service-detail-example-card__media">
                    <Image
                      src={example.image}
                      alt={example.imageAlt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 40vw"
                      className="service-detail-example-card__image"
                    />
                  </div>
                  <div className="service-detail-example-card__copy">
                    <h3>{example.title}</h3>
                    <p>{example.context}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="service-detail-approach" aria-labelledby="service-approach-heading">
          <header className="service-detail-section-heading">
            <div>
              <p className="route-kicker">How we approach it</p>
              <h2 id="service-approach-heading" className="display">A clear path from problem to delivery.</h2>
            </div>
            <p>Each engagement follows a considered sequence, with decisions made visible as the work moves forward.</p>
          </header>

          <div className="service-detail-flow">
            <div className="service-detail-flow__track" aria-hidden="true">
              <span />
            </div>
            {service.approach.map((step, index) => (
              <Reveal
                key={step}
                delay={index * 0.075}
                className={`service-detail-flow__reveal service-detail-flow__reveal--${index + 1}`}
              >
                <article className="service-detail-flow__step">
                  <span className="service-detail-flow__node" aria-hidden="true">
                    <span />
                  </span>
                  <div className="service-detail-flow__card">
                    <p className="service-detail-flow__label">{approachStages[index]}</p>
                    <p>{step}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="service-detail-related">
          <div className="service-detail-section-heading">
            <div>
              <p className="route-kicker">Explore related work</p>
              <h2 className="display">More from the project portfolio.</h2>
            </div>
            <a
              href="https://portfolio.hempongroup.co.ke/projects"
              target="_blank"
              rel="noreferrer"
              className="service-detail-archive-link"
            >
              Browse project archive <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="service-detail-related__links">
            {service.related.map((label) => {
              const projectSlug = resolveRelatedProject(label);
              return projectSlug ? (
                <Link key={label} href={`/case-studies/${projectSlug}`} className="service-detail-related__link">
                  {label} <span aria-hidden="true">↗</span>
                </Link>
              ) : (
                <span key={label} className="service-detail-related__link is-static">{label}</span>
              );
            })}
          </div>
        </section>

        <div className="route-panel service-detail-cta">
          <div>
            <p className="route-kicker">Start with the problem</p>
            <h2 className="display">Let’s work out what makes sense.</h2>
            <p>
              Share what you are trying to achieve. We can help shape a sensible
              next step.
            </p>
          </div>
          <ProjectEnquiryCTA
            service={service.name}
            className="route-link route-link-primary shrink-0"
          >
            Start an enquiry
          </ProjectEnquiryCTA>
        </div>
      </section>
    </MarketingShell>
  );
}

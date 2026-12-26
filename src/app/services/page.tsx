import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import MarketingShell from "@/components/MarketingShell";
import ProjectEnquiryCTA from "@/components/ProjectEnquiryCTA";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";
import { CampaignSlot } from "@/components/campaigns/CampaignRenderer";

export const metadata: Metadata = {
  title: "Website, Software & Digital Services in Kenya",
  description:
    "Explore Hempon Group services: website development, business systems, mobile apps, workflow automation, applied AI and digital product development.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <MarketingShell>
      <section className="services-directory-section section-shell">
        <header className="services-directory-hero">
          <p className="route-kicker">What we do · Services</p>
          <h1 className="display">
            Digital work, <span>built around</span> the business.
          </h1>
          <p>
            Explore the areas where we help businesses and organisations improve
            their digital presence, operations and products. Each service is
            grounded in real delivery experience and shaped around the work it
            needs to do.
          </p>
        </header>

        <CampaignSlot placement="inline" />

        <div className="services-directory-grid" aria-label="Hempon services">
          {services.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={(index % 2) * 0.07}
              className="service-directory-reveal"
            >
              <Link
                href={`/services/${service.slug}`}
                className="service-directory-card group"
              >
                <div className="service-directory-card__media">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 679px) 100vw, (max-width: 1023px) 50vw, 46vw"
                    className="service-directory-card__image"
                  />
                  <span className="service-directory-card__scrim" aria-hidden="true" />
                  <span className="service-directory-card__eyebrow">{service.eyebrow}</span>
                  <span className="service-directory-card__signal" aria-hidden="true">
                    <span />
                  </span>
                </div>
                <div className="service-directory-card__body">
                  <div className="service-directory-card__heading">
                    <h2 className="display">{service.name}</h2>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <p>{service.summary}</p>
                  <span className="service-directory-card__action">
                    Explore service <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="route-panel services-directory-cta">
          <div>
            <p className="route-kicker">Not sure where to begin?</p>
            <h2 className="display">Tell us what you are trying to improve.</h2>
            <p>
              We can help identify the right starting point and shape a useful
              next step around your requirements.
            </p>
          </div>
          <ProjectEnquiryCTA
            service="Not sure yet"
            className="route-link route-link-primary shrink-0"
          >
            Talk it through
          </ProjectEnquiryCTA>
        </div>
      </section>
    </MarketingShell>
  );
}

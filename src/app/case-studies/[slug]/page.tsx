import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarketingShell from "@/components/MarketingShell";
import ProjectEnquiryCTA from "@/components/ProjectEnquiryCTA";
import WhatsAppEnquiryLink from "@/components/WhatsAppEnquiryLink";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) return {};

  return {
    title: `${item.title} | Hempon Group`,
    description: item.summary,
    alternates: { canonical: `/case-studies/${item.slug}` },
    openGraph: {
      title: `${item.title} | Hempon Group`,
      description: item.summary,
      images: item.gallery.slice(0, 1).map((image) => ({ url: image.src })),
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const item = getCaseStudy(slug);
  if (!item) notFound();

  // The case-study gallery is deliberately capped at four images per project.
  const galleryImages = item.gallery.slice(0, 4);

  return (
    <MarketingShell>
      <article className="case-study-page section-shell py-10 sm:py-16">
        <Link
          href="/case-studies"
          className="inline-flex min-h-11 items-center text-sm text-white/72 transition hover:text-[var(--accent)]"
        >
          ← All projects
        </Link>

        <header className="mt-12 max-w-4xl">
          <p className="route-kicker">{item.category} · Hempon project</p>
          <h1 className="display mt-5 text-5xl leading-[.94] sm:text-6xl md:text-7xl">
            {item.title}
          </h1>
          <p className="mt-7 text-base leading-8 text-white/58 sm:text-lg">
            {item.summary}
          </p>
        </header>

        {galleryImages.length > 0 && (
          <section
            className="case-study-gallery mt-12 sm:mt-14"
            aria-label={`${item.title} project imagery`}
          >
            <div className="case-study-gallery__heading">
              <p className="route-kicker">Project imagery</p>
              <span>{galleryImages.length} visual{galleryImages.length === 1 ? "" : "s"}</span>
            </div>
            <div
              className="case-study-gallery__grid"
              data-gallery-count={galleryImages.length}
            >
              {galleryImages.map((image, index) => (
                <figure key={image.src} className="case-study-gallery__item">
                  <div className="case-study-gallery__media">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 60vw"
                      className="case-study-gallery__image"
                      priority={index === 0}
                    />
                  </div>
                  <figcaption className="case-study-gallery__caption">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <section className="route-panel rounded-[26px] p-6 sm:p-8">
            <p className="route-kicker">The context</p>
            <h2 className="display mt-3 text-3xl">
              What the work needed to address.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/62">
              {item.context}
            </p>
          </section>

          <section className="route-panel rounded-[26px] p-6 sm:p-8">
            <p className="route-kicker">Capabilities in the project</p>
            <ul className="mt-5 grid gap-3">
              {item.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex gap-3 text-sm leading-6 text-white/62"
                >
                  <span className="text-[var(--accent)]" aria-hidden="true">
                    ✳
                  </span>
                  {capability}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-5 rounded-[26px] border border-white/[.08] p-6 sm:p-8">
          <p className="route-kicker">The approach</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {item.approach.map((step) => (
              <div
                key={step}
                className="border-t border-white/[.12] pt-4 text-sm leading-6 text-white/62"
              >
                {step}
              </div>
            ))}
          </div>
        </section>

        <section className="route-panel mt-5 rounded-[26px] p-6 sm:p-8">
          <p className="route-kicker">What is documented</p>
          <ul className="mt-5 grid gap-3">
            {item.evidence.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm leading-6 text-white/58"
              >
                <span className="text-[var(--accent)]" aria-hidden="true">
                  —
                </span>
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-6 text-white/68">
            This project overview describes documented scope and capabilities. It does
            not imply measured business outcomes unless explicitly stated.
          </p>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={item.projectUrl}
            target="_blank"
            rel="noreferrer"
            className="route-link route-link-secondary"
          >
            Portfolio project <span aria-hidden="true">↗</span>
          </a>
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="route-link route-link-secondary"
            >
              Visit live product/site <span aria-hidden="true">↗</span>
            </a>
          )}
          <ProjectEnquiryCTA
            service={item.relatedService}
            source="case_study_detail"
          >
            Explore something similar
          </ProjectEnquiryCTA>
          <WhatsAppEnquiryLink
            service={item.relatedService}
            source="case_study"
          >
            Talk it through on WhatsApp
          </WhatsAppEnquiryLink>
        </div>
      </article>
    </MarketingShell>
  );
}

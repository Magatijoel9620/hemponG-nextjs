"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";
import ProjectEnquiryForm from "@/components/ProjectEnquiryForm";
import ProjectEnquiryCTA from "@/components/ProjectEnquiryCTA";
import ProjectEnquiryModal from "@/components/ProjectEnquiryModal";
import BackToTop from "@/components/BackToTop";
import MarketingPageAnalytics from "@/components/MarketingPageAnalytics";
import HomeCapabilityMarquee from "@/components/HomeCapabilityMarquee";
import { StickyScrollStack, type ScrollStackItem } from "@/components/custom/blocks/motion/StickyScrollStackBlock";
import { CampaignSlot } from "@/components/campaigns/CampaignRenderer";

const services = [
  [
    "Websites",
    "High-performance websites that make complex businesses feel simple.",
    "Next.js / React",
  ],
  [
    "Business Systems",
    "Dashboards, portals and internal tools built around the way your team actually works.",
    "Flutter / Supabase",
  ],
  [
    "Mobile Apps",
    "Focused mobile experiences for customers, teams and field operations.",
    "Flutter / API",
  ],
  [
    "Automation",
    "Remove repetitive work with connected workflows, reporting and intelligent processes.",
    "Automation / AI",
  ],
  [
    "AI Experiences",
    "Useful AI integrated where it creates leverage — not added just for the headline.",
    "AI / Data",
  ],
  [
    "Digital Products",
    "From first interaction to production system, we turn ideas into usable products.",
    "Design / Engineering",
  ],
];

const projects = [
  {
    name: "Farmora",
    caseStudySlug: "farmora",
    type: "Farm operations platform",
    summary:
      "Bring livestock, inventory, sales, expenses and farm records into one practical workspace, with reporting for everyday farm decisions.",
    image: "/assets/famora_landscape.jpg",
    href: "https://farmora.hempongroup.co.ke/",
    caseStudyHref: "https://portfolio.hempongroup.co.ke/projects/farmora",
  },
  {
    name: "Landlord Ledger",
    caseStudySlug: "landlord-ledger",
    type: "Property operations",
    summary:
      "Manage properties, rental units, tenants, rent, payments, arrears, maintenance and reporting, with a connected property marketplace.",
    image: "/assets/LL_landscape.jpg",
    href: "https://ledger.hempongroup.co.ke/",
    caseStudyHref:
      "https://portfolio.hempongroup.co.ke/projects/landlord-ledger",
  },
  {
    name: "InvoiceEasy",
    caseStudySlug: "invoiceeasy",
    type: "Business invoicing",
    summary:
      "Create professional invoices, organise customer and product records, track full and partial payments, and share PDF receipts and reports.",
    image: "/assets/ie_landscape.jpg",
    href: "https://downloads.hempongroup.co.ke/invoice-easy/",
    caseStudyHref:
      "https://portfolio.hempongroup.co.ke/projects/flutter-invoice-app",
  },
  {
    name: "FinAI",
    caseStudySlug: "finai",
    type: "Business finance & inventory",
    summary:
      "Follow income, expenses, sales, stock, invoices, customer balances and business performance with AI-powered financial insights.",
    image: "/assets/finai_landscape.png",
    href: "https://finai.hempongroup.co.ke/",
    caseStudyHref: "https://portfolio.hempongroup.co.ke/projects/fintrack-ai",
  },
  {
    name: "DevPilot",
    caseStudySlug: "devpilot",
    type: "Personal productivity",
    summary:
      "Organise projects and applications, plan daily priorities, manage tasks and review workload in a cloud-backed workspace.",
    image: "/assets/devpilot_landscape.png",
    href: "https://devpilot.hempongroup.co.ke/",
    caseStudyHref:
      "https://portfolio.hempongroup.co.ke/projects/building-devpilot-personal-productivity-app",
  },
  {
    name: "Kanyi J. & Company Advocates",
    caseStudySlug: "kanyi-advocates",
    type: "Professional services website",
    summary:
      "A responsive law-firm website redesign focused on presenting legal services and the firm's professional identity clearly.",
    image: "/assets/portfolio/kanyi-j-app.png",
    href: "https://www.kanyij-advocates.co.ke/",
    caseStudyHref:
      "https://portfolio.hempongroup.co.ke/projects/kanyi-j-advocates-website",
  },
  {
    name: "Logistics Website System",
    caseStudySlug: undefined,
    type: "Industry website solution",
    summary:
      "A configurable logistics website starter with shipment tracking, fleet management, service coverage and reusable site structure.",
    image: "/assets/portfolio/logistics-homepage.png",
    href: "https://portfolio.hempongroup.co.ke/projects/config-driven-logistics-website-starter-kit",
    caseStudyHref:
      "https://portfolio.hempongroup.co.ke/projects/config-driven-logistics-website-starter-kit",
  },
  {
    name: "Google Sheets Automation",
    caseStudySlug: "google-sheets-automation",
    type: "Workflow automation",
    summary:
      "Use Google Apps Script to process Google Form responses into structured summaries and dynamic charts, reducing repetitive spreadsheet work.",
    image: "/assets/portfolio/google-sheets-automation.png",
    href: "https://portfolio.hempongroup.co.ke/projects/google-apps-script-automation",
    caseStudyHref:
      "https://portfolio.hempongroup.co.ke/projects/google-apps-script-automation",
  },
  {
    name: "Website Creation",
    caseStudySlug: undefined,
    type: "Business websites & digital presence",
    summary:
      "Business, professional-services, portfolio, campaign, product and e-commerce websites, with responsive layouts and clear enquiry paths.",
    image: "/assets/digital_exp.png",
    href: "https://downloads.hempongroup.co.ke/website-creation/",
    caseStudyHref: "https://portfolio.hempongroup.co.ke/projects",
  },
];
const process = [
  ["Discover", "Understand the business, users and the real problem."],
  ["Shape", "Turn the problem into a focused product direction."],
  ["Build", "Design, engineer and test the experience together."],
  ["Launch", "Ship cleanly, measure what matters and hand over clearly."],
  ["Evolve", "Keep improving as the business, users and opportunities change."],
];

const plans = [
  {
    name: "Starter Website",
    icon: "website",
    price: "From KSh 15,000",
    desc: "A sharp, credible online presence for a small business or professional.",
    tags: ["1–5 pages", "Responsive", "Contact setup"],
    whatsappMessage:
      "Hi Hempon Group! I'm interested in the Starter Website plan, starting from KSh 15,000. I'd like to discuss what I need for my business.",
  },
  {
    name: "Business Website",
    icon: "business",
    price: "From KSh 30,000",
    desc: "A conversion-focused website with stronger structure, content and integrations.",
    tags: ["Multi-page", "SEO foundation", "Integrations"],
    whatsappMessage:
      "Hi Hempon Group! I'm interested in the Business Website plan, starting from KSh 30,000. I'd like to talk about a conversion-focused website for my business.",
  },
  {
    name: "Online Store",
    icon: "store",
    price: "From KSh 45,000",
    desc: "A practical e-commerce experience built around your catalogue and customers.",
    tags: ["Products", "Checkout", "Orders"],
    whatsappMessage:
      "Hi Hempon Group! I'm interested in the Online Store plan, starting from KSh 45,000. I'd like to discuss setting up an online store for my products.",
  },
  {
    name: "Custom Solution",
    icon: "custom",
    price: "Let's scope it",
    desc: "Business software, mobile apps and systems where the product needs to be engineered around you.",
    tags: ["Custom UX", "Database", "Automation"],
    whatsappMessage:
      "Hi Hempon Group! I'm interested in the Custom Solution plan. I have a project in mind and would like to discuss the requirements and scope.",
  },
];

const socials = [
  ["Instagram", "https://www.instagram.com/hempongroup/"],
  ["LinkedIn", "https://www.linkedin.com/in/joel-magati"],
  ["X", "https://x.com/hempon_group"],
  ["TikTok", "https://www.tiktok.com/@hempon.digital.so"],
  ["Facebook", "https://www.facebook.com/share/1CYpdPrizj/"],
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mono flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.28em] text-white/40">
      <span className="h-px w-8 bg-[var(--accent)]" />
      {children}
    </div>
  );
}

function SocialIcon({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[17px] w-[17px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (label === "LinkedIn") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[17px] w-[17px]"
        fill="currentColor"
      >
        <path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.4h3.8v11.3H3.3zM9.4 9.4H13v1.5h.1a4 4 0 0 1 3.6-1.9c3.8 0 4.5 2.5 4.5 5.7v6h-3.8v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.4H9.4z" />
      </svg>
    );
  }
  if (label === "X") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[16px] w-[16px]"
        fill="currentColor"
      >
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.8 22H2.7l7.3-8.4L2.2 2h6.5l4.4 6.9L18.9 2Zm-1.1 17.8h1.7L7.7 4.1H5.9l11.9 15.7Z" />
      </svg>
    );
  }
  if (label === "Facebook") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[17px] w-[17px]"
        fill="currentColor"
      >
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.6 1.6-1.6h1.7V3.6c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v1.9H7v3.1h2.8v8h3.7Z" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-[17px] w-[17px]"
      fill="currentColor"
    >
      <path d="M19.6 8.1a6.1 6.1 0 0 1-4.2-2V15a5.2 5.2 0 1 1-5.2-5.2c.4 0 .8 0 1.1.1v3a2.3 2.3 0 1 0 1.1 2V2h3.1a5.1 5.1 0 0 0 4.1 4.9v1.2Z" />
    </svg>
  );
}


function Nav() {
  const [activeSection, setActiveSection] = useState("home");
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    const sectionIds = [
      "work",
      "capabilities",
      "process",
      "insights",
      "about",
      "support",
      "contact",
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-24% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastY;
        if (currentY < 64) setNavHidden(false);
        else if (delta > 7 && currentY > 120) setNavHidden(true);
        else if (delta < -7) setNavHidden(false);
        lastY = currentY;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sectionLink = (label: string, href: string) => (
    <a
      key={label}
      href={href}
      aria-current={activeSection === href.slice(1) ? "location" : undefined}
      className={`nav-link rounded-full px-3 py-2 text-[15.5px] font-medium transition hover:bg-transparent hover:text-white ${
        activeSection === href.slice(1)
          ? "text-[var(--accent)]"
          : "text-white/95"
      }`}
    >
      {label}
    </a>
  );

  const serviceLinks = [
    ["All services", "/services"],
    ["Websites", "/services/websites"],
    ["Business Systems", "/services/business-systems"],
    ["Mobile Apps", "/services/mobile-apps"],
    ["Automation", "/services/automation"],
    ["AI Experiences", "/services/ai-experiences"],
    ["Digital Products", "/services/digital-products"],
  ];

  return (
    <header className={`nav-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8 ${navHidden ? "is-hidden" : "is-visible"}`}>
      <div className="nav-shell mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <a href="#top" className="group flex min-w-0 items-center gap-2 sm:gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-white/[.12] bg-white/[.035]">
              <Image
                src="/assets/logo/logo_round.png"
                alt="Hempon Group logo"
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="whitespace-nowrap text-[clamp(11px,3.8vw,16px)] font-bold tracking-[.04em] sm:text-[18px] sm:tracking-[.18em]">
              HEMPON GROUP
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 xl:flex"
          >
            {sectionLink("Selected work", "#work")}

            <details
              className="nav-dropdown nav-dropdown--hover group relative"
              onMouseEnter={(event) => {
                event.currentTarget.open = true;
              }}
              onMouseLeave={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) {
                  event.currentTarget.open = false;
                }
              }}
              onFocus={(event) => {
                event.currentTarget.open = true;
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(document.activeElement)) {
                  event.currentTarget.open = false;
                }
              }}
            >
              <summary
                aria-current={activeSection === "capabilities" ? "location" : undefined}
                aria-haspopup="true"
                className="nav-link flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 transition hover:bg-transparent hover:text-white"
              >
                Services{" "}
                <span className="text-[13.5px] transition group-open:rotate-180 group-hover:rotate-180 group-focus-within:rotate-180">
                  ⌄
                </span>
              </summary>

              <div className="nav-dropdown-panel absolute left-0 top-full z-[80] w-64 pt-3">
                <div className="rounded-2xl border border-white/[.12] bg-[#0a0e14]/[.98] p-2 shadow-2xl shadow-black/40 backdrop-blur-2xl">
                  {serviceLinks[0] && (
                    <a
                      href={serviceLinks[0][1]}
                      className="arrow-push block min-h-11 rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--accent)] transition hover:bg-white/[.05]"
                    >
                      {serviceLinks[0][0]} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <div className="my-1 border-t border-white/[.08]" />
                  {serviceLinks.slice(1).map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-white/92 transition hover:bg-transparent hover:text-white"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </details>

            <Link
              href="/products"
              className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 hover:bg-transparent hover:text-white"
            >
              Products
            </Link>

            <Link
              href="/case-studies"
              className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 hover:bg-transparent hover:text-white"
            >
              Our Work
            </Link>

            <Link
              href="/industries"
              className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 hover:bg-transparent hover:text-white"
            >
              Industries
            </Link>

            <a
              href="#process"
              aria-current={activeSection === "process" ? "location" : undefined}
              className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 hover:bg-transparent hover:text-white"
            >
              Process
            </a>

            <a
              href="#insights"
              aria-current={activeSection === "insights" ? "location" : undefined}
              className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 hover:bg-transparent hover:text-white"
            >
              Insights
            </a>

            {sectionLink("About", "#about")}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#contact"
              className="quiet-cta arrow-push rounded-full px-3 py-2.5 text-[15px] font-bold sm:px-4 sm:text-[16.5px]"
            >
              Let’s talk <span aria-hidden="true">↗</span>
            </a>

            <details className="nav-mobile group relative xl:hidden">
              <summary
                aria-label="Open navigation menu"
                className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-white/[.12] bg-white/[.04] text-white/85 [&::-webkit-details-marker]:hidden"
              >
                <span className="text-[27px]">☰</span>
              </summary>

              <nav
                aria-label="Mobile navigation"
                className="absolute right-0 top-[calc(100%+12px)] max-h-[min(76dvh,560px)] w-[min(88vw,360px)] overflow-y-auto overscroll-contain rounded-2xl border border-white/[.12] bg-[#090d13]/[.98] p-3 shadow-2xl"
              >
                <a
                  href="#work"
                  aria-current={activeSection === "work" ? "location" : undefined}
                  onClick={(event) =>
                    event.currentTarget
                      .closest("details.nav-mobile")
                      ?.removeAttribute("open")
                  }
                  className="mobile-nav-link"
                >
                  Selected work
                </a>

                <details className="mobile-nav-group group">
                  <summary aria-current={activeSection === "capabilities" ? "location" : undefined} className="mobile-nav-link flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                    Services{" "}
                    <span className="text-white/35 transition group-open:rotate-180">
                      ⌄
                    </span>
                  </summary>

                  <div className="mb-2 ml-3 grid gap-1 border-l border-white/[.1] pl-3">
                    {serviceLinks.map(([label, href]) => (
                      <a key={href} href={href} className="mobile-nav-sub">
                        {label}
                      </a>
                    ))}
                  </div>
                </details>

                <Link href="/products" className="mobile-nav-link">
                  Products
                </Link>
                <Link href="/case-studies" className="mobile-nav-link">
                  Our Work
                </Link>
                <Link href="/industries" className="mobile-nav-link">
                  Industries
                </Link>
                <a
                  href="#insights"
                  aria-current={activeSection === "insights" ? "location" : undefined}
                  onClick={(event) =>
                    event.currentTarget
                      .closest("details.nav-mobile")
                      ?.removeAttribute("open")
                  }
                  className="mobile-nav-link"
                >
                  Insights
                </a>

                <a
                  href="#process"
                  aria-current={activeSection === "process" ? "location" : undefined}
                  onClick={(event) =>
                    event.currentTarget
                      .closest("details.nav-mobile")
                      ?.removeAttribute("open")
                  }
                  className="mobile-nav-link"
                >
                  How we work
                </a>

                <a
                  href="#about"
                  aria-current={activeSection === "about" ? "location" : undefined}
                  onClick={(event) =>
                    event.currentTarget
                      .closest("details.nav-mobile")
                      ?.removeAttribute("open")
                  }
                  className="mobile-nav-link"
                >
                  About Hempon
                </a>

                <a
                  href="#support"
                  aria-current={activeSection === "support" ? "location" : undefined}
                  onClick={(event) =>
                    event.currentTarget
                      .closest("details.nav-mobile")
                      ?.removeAttribute("open")
                  }
                  className="mobile-nav-link"
                >
                  Maintenance & support
                </a>

                <a
                  href="#contact"
                  aria-current={activeSection === "contact" ? "location" : undefined}
                  onClick={(event) =>
                    event.currentTarget
                      .closest("details.nav-mobile")
                      ?.removeAttribute("open")
                  }
                  className="mobile-nav-link"
                >
                  Contact details
                </a>
              </nav>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}

function HeroBrand() {
  return (
    <div className="hero-brand relative mx-auto h-[430px] w-full max-w-[600px] sm:h-[500px] lg:h-[620px]">
      <div className="hero-ring hero-ring-a" />
      <div className="hero-ring hero-ring-b" />
      <div className="hero-card hero-card-a">
        <Image
          src="/assets/famora_landscape.jpg"
          alt="Farmora product interface"
          fill
          sizes="220px"
          loading="eager"
          className="object-cover"
        />
      </div>
      <div className="hero-card hero-card-b">
        <Image
          src="/assets/LL_landscape.jpg"
          alt="Landlord Ledger property management product interface"
          fill
          sizes="180px"
          loading="eager"
          className="object-cover"
        />
      </div>
      <div className="hero-card hero-card-c">
        <Image
          src="/assets/digital_exp.png"
          alt="Digital experiences project"
          fill
          sizes="190px"
          className="object-cover"
        />
      </div>
      <div className="hero-card hero-card-d">
        <Image
          src="/assets/ie_landscape.jpg"
          alt="InvoiceEasy invoicing product interface"
          fill
          sizes="150px"
          loading="eager"
          className="object-cover"
        />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="hero-monogram hero-monogram--invoice absolute right-[13%] top-[16%] z-10"
      >
        <div className="hero-monogram-inner">
          <span>HG</span>
          <small>
            HEMPON
            <br />
            GROUP
          </small>
        </div>
      </motion.div>
      <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/[.1] bg-[#090d13]/80 px-4 py-2 backdrop-blur-xl">
        <span className="mono text-[9px] uppercase tracking-[.24em] text-white/45">
          Innovation • Technology • Growth
        </span>
      </div>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.9, 0]);
  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden border-b border-white/[.07] pt-28 sm:pt-32 lg:pt-36"
      id="home"
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="hero-light hero-light-a" />
      <div className="hero-light hero-light-b" />
      <div className="section-shell relative flex min-h-[calc(100svh-7rem)] items-center pb-10 lg:pb-14">
        <div className="grid w-full items-center gap-4 lg:grid-cols-[1.3fr_.7fr]">
          <motion.div
            style={{ y, opacity }}
            className="relative z-10 min-w-0 max-w-none pt-6 lg:pt-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mono flex items-center gap-3 text-[9px] uppercase tracking-[.28em] text-white/38 sm:text-[10px]"
            >
              <span
                aria-hidden="true"
                className="status-ripple h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              />{" "}
              DIGITAL PRODUCTS • SYSTEMS • AUTOMATION
            </motion.div>
            <h1 className="display mt-6 w-max max-w-none pr-[.16em] text-[clamp(3.4rem,7vw,6.5rem)] leading-[.82] xl:text-[clamp(4.2rem,7.3vw,7.2rem)]">
              <span className="block overflow-hidden pb-[.08em]">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  WE BUILD
                </motion.span>
              </span>
              <span className="flex w-max max-w-none whitespace-nowrap overflow-hidden pb-[.08em] pr-[.16em]">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block text-white/25"
                >
                  WHAT
                </motion.span>
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.43,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="ml-[.18em] block text-gradient"
                >
                  MATTERS.
                </motion.span>
              </span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-8 max-w-xl text-[15px] leading-7 text-white/46 sm:text-base md:text-lg"
            >
              Websites, mobile applications, business software and automation —
              engineered around the way your business actually works.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.56 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="#work">Explore the work</MagneticButton>
              <a
                href="#contact"
                className="quiet-outline arrow-push rounded-full border border-white/[.13] px-5 py-3 text-sm font-medium text-white/62 transition hover:border-white/30 hover:bg-white/[.035] hover:text-white"
              >
                Tell us the problem <span aria-hidden="true">↗</span>
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            style={{ opacity }}
            className="relative order-last -mt-4 lg:order-last lg:mt-0"
          >
            <HeroBrand />
          </motion.div>
        </div>
      </div>
      <HomeCapabilityMarquee />
    </section>
  );
}

function Services() {
  const [activeService, setActiveService] = useState("Websites");
  const [businessNeed, setBusinessNeed] = useState("presence");

  const serviceDetails: Record<
    string,
    { fit: string; outcomes: string[]; deliverables: string[] }
  > = {
    Websites: {
      fit: "Your business needs a clearer, more credible online presence or a better way for customers to discover and contact you.",
      outcomes: [
        "Explain your offer clearly",
        "Build trust before the first conversation",
        "Turn visits into enquiries or orders",
      ],
      deliverables: [
        "Business and corporate websites",
        "E-commerce and catalogue experiences",
        "Portfolio and campaign websites",
        "Responsive layouts, contact paths and SEO foundations",
      ],
    },
    "Business Systems": {
      fit: "Your team is coordinating work across spreadsheets, messages or disconnected tools and needs one practical place to manage operations.",
      outcomes: [
        "Make day-to-day work easier to track",
        "Give teams a clearer operational view",
        "Reduce manual coordination and duplicate entry",
      ],
      deliverables: [
        "Dashboards and admin portals",
        "Workflow-specific business applications",
        "Data management and reporting interfaces",
        "Role-aware operational workflows where required",
      ],
    },
    "Mobile Apps": {
      fit: "Customers or field teams need a focused mobile experience, including workflows that may need to work reliably on the move.",
      outcomes: [
        "Put key workflows in users’ hands",
        "Support field and customer interactions",
        "Connect mobile experiences to business data",
      ],
      deliverables: [
        "Android and iOS applications",
        "Customer and staff-facing experiences",
        "API and backend integrations",
        "Offline-aware workflows where the use case requires them",
      ],
    },
    Automation: {
      fit: "Repeated admin, handovers, notifications or reporting are taking time that could be spent running the business.",
      outcomes: [
        "Reduce repetitive manual steps",
        "Connect existing tools and processes",
        "Make routine information easier to act on",
      ],
      deliverables: [
        "Workflow automation",
        "System integrations and notifications",
        "Reporting and data handovers",
        "Process review and implementation",
      ],
    },
    "AI Experiences": {
      fit: "There is a specific customer or team task where AI could make information easier to find, understand or act on.",
      outcomes: [
        "Help users navigate information",
        "Support faster first-line responses",
        "Add useful intelligence to an existing workflow",
      ],
      deliverables: [
        "Website assistant experiences",
        "Knowledge-guided question and answer flows",
        "AI features connected to relevant business context",
        "Human handoff paths for requests needing support",
      ],
    },
    "Digital Products": {
      fit: "You have a product idea or an existing digital service that needs to be shaped, built or improved as a complete experience.",
      outcomes: [
        "Turn an idea into a usable product",
        "Bring customer and operational journeys together",
        "Create a foundation that can evolve",
      ],
      deliverables: [
        "Product discovery and experience design",
        "Web and mobile product development",
        "Application architecture and integrations",
        "Iteration, refinement and ongoing improvements",
      ],
    },
  };

  const needRecommendations: Record<string, string> = {
    presence: "Websites",
    operations: "Business Systems",
    mobile: "Mobile Apps",
    repetitive: "Automation",
    answers: "AI Experiences",
    idea: "Digital Products",
  };
  const needOptions = [
    ["presence", "I need customers to find and understand my business"],
    ["operations", "I want to organise how my business or team works"],
    ["mobile", "I need a mobile experience for customers or staff"],
    ["repetitive", "I want to reduce repetitive manual work"],
    ["answers", "I want to make information or support easier to access"],
    ["idea", "I have a digital product idea to develop"],
  ];
  const recommendedService = needRecommendations[businessNeed];
  const selectedDetails = serviceDetails[activeService];

  const trackService = (title: string, interaction: string) => {
    if (!posthog.__loaded) return;
    posthog.capture("service_inquiry_started", { service: title, interaction });
    posthog.logger.info("service inquiry started", {
      interaction,
      service: title,
    });
  };

  return (
    <section
      id="capabilities"
      className="relative border-y border-white/[.07] py-24 sm:py-28 md:py-36 section-grid-bg"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="display mt-6 max-w-lg text-5xl leading-[.94] sm:text-6xl md:text-7xl">
              Build the <span className="text-white/25">thing</span> your
              business is missing.
            </h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/48 md:text-base">
              Websites are only one layer. We build the digital systems around
              the business too — from customer-facing experiences to the tools
              that make the operation run.
            </p>
            <div className="mt-10 mono text-[10px] uppercase tracking-[.24em] text-white/25">
              Design × Engineering × Operations
            </div>
            <Link
              href="/services"
              className="text-link-underline mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--accent) transition hover:text-white"
            >
              Explore all services <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div>
            <div className="service-bento-grid magic-bento-grid">
              {services.map(([title, desc, tech], i) => {
                const isActive = activeService === title;
                const visuals = [
                  { image: "/assets/digital_exp.png", alt: "Professional website interface" },
                  { image: "/assets/famora_landscape.jpg", alt: "operations dashboard" },
                  { image: "/assets/ie_landscape.jpg", alt: "Mobile invoicing product interface" },
                  { image: "/assets/portfolio/google-sheets-automation.png", alt: "Connected workflow automation" },
                  { image: "/assets/finai_landscape.png", alt: "AI-powered business finance interface" },
                  { image: "/assets/devpilot_landscape.png", alt: "Digital product interface" },
                ];
                return (
                  <motion.button
                    type="button"
                    key={title}
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveService(title);
                      trackService(title, "service_explorer");
                      document.getElementById("service-explorer")?.scrollIntoView({
                        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                        block: "center",
                      });
                    }}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: 0.6, delay: i * 0.07 }}
                    className={`service-bento-card magic-bento-card group relative ${isActive ? "is-active" : ""}`}
                  >
                    <Image
                      src={visuals[i].image}
                      alt={visuals[i].alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
                      className="service-bento-image"
                    />
                    <span className="service-bento-scrim" aria-hidden="true" />
                    <span className="service-bento-content">
                      <span className="flex items-center justify-between gap-3">
                        <span className="mono text-[10px] uppercase tracking-[.18em] text-[var(--accent)]">{tech}</span>
                        <span className="service-bento-signal" aria-hidden="true"><span /></span>
                      </span>
                      <span className="mt-auto block">
                        <span className="display block text-2xl tracking-[-.045em] sm:text-3xl">{title}</span>
                        <span className="mt-2 block max-w-md text-sm leading-6 text-white/95">{desc}</span>
                        <span className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[.12em] text-[var(--accent)] transition-all group-hover:gap-3">
                          {isActive ? "Selected ✓" : "Explore ↗"}
                        </span>
                      </span>
                    </span>
                    <span className="service-bento-outline" aria-hidden="true" />
                  </motion.button>
                );
              })}
            </div>

            <motion.div
              key={activeService}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              id="service-explorer"
              className="mt-4 scroll-mt-28 rounded-[28px] border border-[var(--accent)]/20 bg-[#0c1218] p-6 sm:p-8"
              aria-live="polite"
            >
              <div className="mono text-[9px] uppercase tracking-[.22em] text-[var(--accent)]">
                Explore the service
              </div>
              <div className="mt-3 grid gap-7 lg:grid-cols-[.9fr_1.1fr]">
                <div>
                  <h3 className="display text-3xl tracking-[-.04em]">
                    {activeService}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/52">
                    {selectedDetails.fit}
                  </p>
                  <a
                    href={`https://wa.me/254738219953?text=${encodeURIComponent(
                      `Hi Hempon Group! I'm interested in your ${activeService} service. ${selectedDetails.fit} I'd like to explore how this could work for my business.`,
                    )}`}
                    onClick={() =>
                      trackService(activeService, "service_detail_whatsapp")
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[#10140d] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    Explore this idea together <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={`/services/${activeService.toLowerCase().replaceAll(" ", "-")}`}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-[var(--accent)]"
                  >
                    View full service details <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="mono text-[9px] uppercase tracking-[.18em] text-white/35">
                      What it helps with
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {selectedDetails.outcomes.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm leading-6 text-white/65"
                        >
                          <span className="text-[var(--accent)]">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mono text-[9px] uppercase tracking-[.18em] text-white/35">
                      Possible deliverables
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {selectedDetails.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm leading-6 text-white/65"
                        >
                          <span className="text-[var(--accent)]">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="mt-12 rounded-[28px] border border-white/[.09] bg-white/[.025] p-6 sm:p-8">
              <SectionLabel>Find a starting point</SectionLabel>
              <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_.8fr]">
                <div>
                  <h3 className="display max-w-xl text-3xl leading-tight sm:text-4xl">
                    What are you trying to improve?
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-white/42">
                    Choose the closest match. We’ll suggest a useful place to
                    start — the right solution can be refined together.
                  </p>
                  <div className="mt-6 grid gap-2">
                    {needOptions.map(([value, label]) => (
                      <button
                        type="button"
                        key={value}
                        aria-pressed={businessNeed === value}
                        onClick={() => setBusinessNeed(value)}
                        className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${businessNeed === value ? "border-[var(--accent)]/55 bg-[var(--accent)]/[.08] text-white" : "border-white/[.08] bg-black/10 text-white/55 hover:border-white/20 hover:text-white/95"}`}
                      >
                        <span>{label}</span>
                        <span
                          className={
                            businessNeed === value
                              ? "text-[var(--accent)]"
                              : "text-white/25"
                          }
                        >
                          {businessNeed === value ? "●" : "○"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-[22px] border border-white/[.08] bg-[#090d12] p-5 sm:p-6">
                  <div>
                    <div className="mono text-[9px] uppercase tracking-[.2em] text-[var(--accent)]">
                      A place to begin
                    </div>
                    <h4 className="display mt-4 text-3xl">
                      {recommendedService}
                    </h4>
                    <p className="mt-3 text-sm leading-6 text-white/45">
                      {serviceDetails[recommendedService].fit}
                    </p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveService(recommendedService);
                        trackService(
                          recommendedService,
                          "service_finder_recommendation",
                        );
                        document
                          .getElementById("capabilities")
                          ?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                      }}
                      className="min-h-11 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:border-white/40 hover:text-white"
                    >
                      Explore recommendation
                    </button>
                    <ProjectEnquiryCTA
                      service={recommendedService}
                      className="min-h-11 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[#071006] transition hover:brightness-110"
                    >
                      Let’s talk about this direction
                    </ProjectEnquiryCTA>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section
      id="work"
      className="selected-work-section relative py-24 sm:py-28 md:py-40 section-grid-bg"
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="display mt-6 max-w-4xl text-5xl leading-[.92] sm:text-6xl md:text-8xl">
              Real products.
              <br />
              <span className="text-white/25">Practical solutions.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-6 text-white/42">
              A selection of business platforms, live products, client websites
              and workflow solutions. Explore the working experience or read how
              each project was shaped.
            </p>
            <Link
              href="/products"
              className="text-link-underline arrow-push mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--accent) transition hover:text-white"
            >
              Explore the Hempon product centre ↗
            </Link>
            <a
              href="https://portfolio.hempongroup.co.ke/projects"
              target="_blank"
              rel="noreferrer"
              className="text-link-underline arrow-push mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--accent)] transition hover:text-white"
            >
              Browse the complete project archive ↗
            </a>
          </div>
        </div>

        <div className="selected-work-grid mt-14 md:mt-16">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.62, delay: (i % 3) * 0.06 }}
              className="selected-work-card group"
            >
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Explore ${p.name}`}
                className="selected-work-card__media-link"
              >
                <div className="selected-work-card__media">
                  <Image
                    src={p.image}
                    alt={`${p.name} project preview`}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 60vw"
                    loading={i < 2 ? "eager" : "lazy"}
                    className="selected-work-card__image"
                  />
                  <span className="selected-work-card__scrim" />
                  <span className="selected-work-card__type">{p.type}</span>
                </div>
              </a>

              <div className="selected-work-card__content">
                <div className="selected-work-card__copy">
                  <h3 className="selected-work-card__title">{p.name}</h3>
                  <p className="selected-work-card__summary">{p.summary}</p>
                </div>

                <div className="selected-work-card__actions">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => {
                      if (posthog.__loaded) {
                        posthog.capture("portfolio_viewed", {
                          project: p.name,
                          destination: p.href,
                          interaction: "project_experience",
                        });
                      }
                    }}
                    className="selected-work-card__primary-action"
                  >
                    {[
                      "Farmora",
                      "Landlord Ledger",
                      "FinAI",
                      "DevPilot",
                    ].includes(p.name)
                      ? "Open product"
                      : p.name === "Website Creation"
                        ? "Explore service"
                        : "View project"}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={
                      p.caseStudySlug
                        ? `/case-studies/${p.caseStudySlug}`
                        : p.caseStudyHref
                    }
                    target={p.caseStudySlug ? undefined : "_blank"}
                    rel={p.caseStudySlug ? undefined : "noreferrer"}
                    onClick={() => {
                      if (posthog.__loaded) {
                        posthog.capture("portfolio_viewed", {
                          project: p.name,
                          destination: p.caseStudySlug
                            ? `/case-studies/${p.caseStudySlug}`
                            : p.caseStudyHref,
                          interaction: "case_study",
                        });
                      }
                    }}
                    className="selected-work-card__story-action"
                  >
                    Read project story <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const featuredInsights = [
  {
    category: "Business systems",
    title: "One Payment Backbone, Multiple SaaS Products",
    summary:
      "The thinking behind a reusable payment layer for payment initiation, verification, webhooks, idempotency and billing integrations.",
    href: "https://portfolio.hempongroup.co.ke/posts/building-a-reusable-payment-engine-for-multiple-saas-products",
  },
  {
    category: "Professional services",
    title: "Beyond a Website: Adoyo J. & Company Advocates",
    summary:
      "A digital-presence project combining website development, professional email setup and essential digital-branding materials.",
    href: "https://portfolio.hempongroup.co.ke/posts/building-adoyo-j-company-advocates-digital-presence",
  },
  {
    category: "Web platforms",
    title: "One Foundation, Many Industries",
    summary:
      "How a configurable website system can support business, legal, clinic, school, hospitality, construction, property and e-commerce experiences.",
    href: "https://portfolio.hempongroup.co.ke/posts/building-a-config-driven-multi-industry-website-starter-kit",
  },
  {
    category: "Product development",
    title: "InvoiceEasy: A Smarter Way to Create and Manage Invoices",
    summary:
      "The evolution from a lightweight invoice generator into an offline-first, cloud-enabled business invoicing platform.",
    href: "https://portfolio.hempongroup.co.ke/posts/building-a-cross-platform-invoice-app-with-flutter",
  },
];

function Insights() {
  return (
    <section id="insights" className="border-y border-white/[.07] py-20 sm:py-24 md:py-32 section-grid-bg">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>From the workbench</SectionLabel>
            <h2 className="display mt-6 max-w-3xl text-4xl leading-[.94] sm:text-5xl md:text-7xl">
              The thinking behind
              <br />
              <span className="text-white/25">the things we build.</span>
            </h2>
          </div>
          <a
            href="https://portfolio.hempongroup.co.ke/posts"
            target="_blank"
            rel="noreferrer"
            className="text-link-underline inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] transition hover:text-white"
          >
            Read all insights and build notes ↗
          </a>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {featuredInsights.map((item, index) => (
            <motion.a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                if (posthog.__loaded) {
                  posthog.capture("insight_opened", {
                    title: item.title,
                    category: item.category,
                    source: "homepage",
                  });
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="group flex min-h-[250px] flex-col rounded-[24px] border border-white/[.08] bg-[#0b0f15] p-6 transition hover:-translate-y-1 hover:border-[var(--accent)]/35"
            >
              <p className="mono text-[9px] uppercase tracking-[.2em] text-[var(--accent)]">
                {item.category}
              </p>
              <h3 className="display mt-7 text-2xl leading-tight transition group-hover:text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/45">
                {item.summary}
              </p>
              <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-7 text-sm font-semibold text-white/85">
                Read the story{" "}
                <span className="transition group-hover:translate-x-1">↗</span>
              </span>
            </motion.a>
          ))}
        </div>
        <div className="mt-8">
          <a
            href="/insights"
            className="text-link-underline inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] hover:text-white"
          >
            Explore all insights ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section
      id="process"
      className="overflow-hidden border-y border-white/[.07] py-20 sm:py-28 md:py-36 section-grid-bg"
    >
      <div className="section-shell">
        <div className="max-w-3xl">
          <SectionLabel>Process</SectionLabel>
          <h2 className="display mt-6 text-[clamp(2.25rem,11vw,3rem)] leading-[.94] sm:text-6xl md:text-7xl">
            Less ceremony.
            <br />
            <span className="text-gradient">More momentum.</span>
          </h2>
          <p className="mt-7 max-w-xl text-sm leading-7 text-white/42 md:text-base">
            A lean process that keeps decisions close to the actual problem and
            the finished product close to the people using it.
          </p>
        </div>
        <div className="process-waterfall mt-12 sm:mt-16" aria-label="Our process">
          <div className="process-waterfall-track" aria-hidden="true"><span /></div>
          {process.map(([title, description], index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="process-waterfall-step"
            >
              <span className="process-waterfall-node" aria-hidden="true"><span /></span>
              <div className="process-waterfall-card">
                <span className="mono text-[10px] uppercase tracking-[.2em] text-[var(--accent)]">The approach</span>
                <h3 className="display mt-5 text-2xl sm:text-3xl">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-white/55">{description}</p>
                <div className="process-waterfall-underline mt-7 h-px w-full overflow-hidden bg-white/[.1]"><span className="pulse-line block h-full origin-left bg-[var(--accent)]" /></div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 md:py-40 section-grid-bg"
    >
      <div className="section-shell">
        <div className="about-bento-grid magic-bento-grid">
          <div className="about-bento-intro">
            <SectionLabel>About Hempon</SectionLabel>
            <h2 className="display mt-6 text-5xl leading-[.92] sm:text-6xl md:text-7xl">
              Technology should{" "}
              <span className="text-white/25">fit the business.</span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/48 md:text-base">
              Practical digital work, shaped around the people, processes and
              decisions that keep an organisation moving.
            </p>
          </div>
          <div className="about-bento-story">
            <p className="max-w-3xl text-xl leading-[1.35] text-white/80 sm:text-2xl md:text-3xl">
              We help businesses and organizations turn ideas into modern
              websites, applications, automation tools, and digital systems that
              solve real operational problems.
            </p>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/55 md:text-base">
              We bring design, engineering and practical business understanding
              together to create digital experiences that are useful in the real
              world — from a clear first website to software shaped around the
              way an organisation operates.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45 md:text-base">
              We start by understanding the challenge, agree on a sensible
              direction, and build with room for the solution to evolve as your
              needs change.
            </p>
            <a
              href="https://portfolio.hempongroup.co.ke/"
              target="_blank"
              rel="noreferrer"
              className="text-link-underline mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] transition hover:text-white"
            >
              Explore Hempon Portfolio — selected work & digital products{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="about-bento-principles">
            {[
              ["Business first", "Start with the real operational need."],
              ["Built to evolve", "Leave room for the next stage of growth."],
              ["Clear communication", "Keep decisions and delivery understandable."],
              ["Modern technology", "Choose tools that serve the outcome."],
            ].map(([title, description]) => (
              <div key={title} className="about-bento-principle">
                <span className="mono text-[10px] uppercase tracking-[.18em] text-[var(--accent)]">{title}</span>
                <p className="mt-3 text-sm leading-6 text-white/55">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "Hempon Group took our website from an idea to something that finally feels professional, clear and true to who we are. They listened to what we needed and turned it into a site our clients can actually use.",
    name: "Eve",
    organization: "Kanyi J. & Company Advocates",
    website: "https://kanyij-advocates.co.ke/",
    project: "Website design & development",
  },
  {
    quote:
      "What stood out was how practical the whole solution was. The spreadsheet, scripts and Google Forms work together in a way that makes our day-to-day work much easier. It feels built for the way we actually operate.",
    name: "Michael",
    organization: "CRSML",
    project: "App script, spreadsheet & Google Forms",
  },
  {
    quote:
      "Hempon Group understood the direction we wanted and translated the case study into a clean, convincing design. The mockup made the idea much easier to present and communicate.",
    name: "Rajesh",
    organization: "Clarity Solution",
    project: "Project presentation design",
  },
  {
    quote:
      "The card design came out polished and professional, while still feeling like our own brand. The process was straightforward and the result was exactly the kind of finish we were looking for.",
    name: "Margaret",
    organization: "Everhealthy Multidynamic Int'l Ltd",
    project: "Card design",
  },
  {
    quote:
      "We wanted an RSVP card that felt warm, clear and appropriate for our Mothers Union event. Hempon Group gave us a design that was easy to share and looked genuinely well put together.",
    name: "Dorothy",
    organization: "ACK St Philip Likoni Mothers Union",
    project: "RSVP card design",
  },
  {
    quote:
      "From the logo and letterhead to setting up the office tools, Hempon Group helped us get the pieces working together. It was a practical service that made our day-to-day presentation much more professional.",
    name: "Jully",
    organization: "Adoyo J. & Co. Advocates",
    project: "Logo, letterhead & office tools setup",
  },
  {
    quote:
      "The company profile gave us a much better way to present what Eco Fume does. The design was clear, professional and made the information easier for people to understand at a glance.",
    name: "Eco_Fumes_Ke",
    organization: "Eco Fume",
    project: "Company profile design",
  },
  {
    quote:
      "We needed a simple identity that our youth group could confidently use across our documents. Hempon Group gave us a logo and letterhead that made everything feel more organised and official.",
    name: "SYG",
    organization: "Shakers Youth Group",
    project: "Logo & letterhead design",
  },
];

function Testimonials() {
  const items: ScrollStackItem[] = testimonials.map((testimonial, index) => ({
    id: `${testimonial.organization}-${testimonial.name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title: testimonial.name,
    badge: testimonial.organization,
    contentType: "custom",
    description: testimonial.quote,
    icon: <span aria-hidden="true" className="testimonial-quote-mark">“</span>,
    customContent: (
      <div className="testimonial-stack-content">
        <blockquote>“{testimonial.quote}”</blockquote>
        <div className="testimonial-stack-attribution">
          <div>
            <p className="testimonial-stack-name">{testimonial.name}</p>
            {testimonial.website ? (
              <a href={testimonial.website} target="_blank" rel="noreferrer" className="testimonial-stack-org">
                {testimonial.organization} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="testimonial-stack-org">{testimonial.organization}</p>
            )}
          </div>
          <span className="testimonial-stack-project">{testimonial.project}</span>
        </div>
      </div>
    ),
    accent: index % 2 === 0 ? "lime" : "neutral",
  }));

  return (
    <section
      id="testimonials"
      className="relative overflow-x-clip border-y border-white/[.07] py-20 sm:py-24 md:py-28 section-grid-bg"
    >
      <div className="section-shell">
        <StickyScrollStack
          items={items}
          enableGlow={false}
          scaleStep={0.035}
          stackOffsetStep={15}
          headerContentType="text-button"
          headerTitle="Built with people. Not just for them."
          headerSubtitle="A few words from people and organisations we have had the chance to build with — across websites, design and practical digital systems."
          headerButtonText="Start a conversation"
          headerButtonHref="#contact"
          className="testimonial-scroll-stack"
        />
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section
      id="pricing"
      className="pricing-section border-y border-white/[.07] bg-[#090c11] py-24 sm:py-28 md:py-36 section-grid-bg"
    >
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>Starting points</SectionLabel>
            <h2 className="display mt-6 text-5xl leading-[.94] sm:text-6xl md:text-7xl">
              Choose a <span className="text-white/25">direction.</span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/55 md:text-base">
              Clear starting points for common projects. Custom software and
              larger systems are scoped around the actual problem.
            </p>
            <p className="mt-5 max-w-md text-xs leading-6 text-white/42">
              Prices shown are starting points. The final quotation depends on
              the agreed scope, content, features and integrations.
            </p>
            <a
              href="#contact"
              className="text-link-underline mt-8 inline-flex text-sm font-semibold text-[var(--accent)] transition hover:text-white"
            >
              Let&apos;s scope something different <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="pricing-bento-grid" aria-label="Project starting points">
            {plans.map((p, index) => {
              const featured = p.name === "Business Website";
              const layoutClass = {
                "Starter Website": "pricing-bento-card--starter",
                "Business Website": "pricing-bento-card--business",
                "Online Store": "pricing-bento-card--store",
                "Custom Solution": "pricing-bento-card--custom",
              }[p.name];

              return (
                <motion.article
                  key={p.name}
                  className={`pricing-bento-card ${layoutClass} ${featured ? "pricing-bento-card--featured" : ""}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{ duration: 0.48, delay: index * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
                  whileHover={{ y: -5, transition: { duration: 0.22 } }}
                >
                  <div className="pricing-bento-card__topline">
                    <span className="pricing-bento-card__eyebrow">
                      {featured ? "For growing businesses" : p.name === "Starter Website" ? "A clear first presence" : p.name === "Online Store" ? "Sell online" : "Built around your workflow"}
                    </span>
                    <span className="pricing-bento-card__icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        {p.icon === "website" ? (
                          <>
                            <rect x="3" y="4" width="18" height="13" rx="2" />
                            <path d="M8 21h8m-4-4v4" />
                          </>
                        ) : p.icon === "business" ? (
                          <>
                            <path d="M4 21V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16M2 21h20" />
                            <path d="M8 7h2m-2 4h2m-2 4h2m3-8h1m-1 4h1m-1 4h1m4-4h1m-1 4h1" />
                          </>
                        ) : p.icon === "store" ? (
                          <>
                            <path d="M5 8h14l1 13H4L5 8Z" />
                            <path d="M9 9V6a3 3 0 0 1 6 0v3" />
                          </>
                        ) : (
                          <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-7-2 14" />
                        )}
                      </svg>
                    </span>
                  </div>

                  <div className="pricing-bento-card__body">
                    <div className="min-w-0">
                      <h3 className="display pricing-bento-card__title">{p.name}</h3>
                      <p className="pricing-bento-card__description">{p.desc}</p>
                      <ul className="pricing-bento-card__tags" aria-label={`${p.name} highlights`}>
                        {p.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pricing-bento-card__action">
                      <p className="pricing-bento-card__price">{p.price}</p>
                      <a
                        href={`https://wa.me/254738219953?text=${encodeURIComponent(p.whatsappMessage)}`}
                        onClick={() => {
                          if (!posthog.__loaded) return;

                          posthog.capture("pricing_plan_inquiry_started", {
                            plan: p.name,
                          });
                          posthog.logger.info("pricing plan inquiry started", {
                            interaction: "pricing_whatsapp_cta",
                            plan: p.name,
                          });
                        }}
                        target="_blank"
                        rel="noreferrer"
                        className="pricing-bento-card__cta"
                      >
                        <span>Chat on WhatsApp</span>
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4">
                          <path d="M20 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.4A8.4 8.4 0 1 1 20 11.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                          <path d="M8.5 8.5c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.6 1.4c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.8 1.1 1.4 2 1.8.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.3.6c.2.1.3.2.3.4 0 .3-.2 1-.7 1.3-.5.4-1 .5-1.6.3-.6-.2-1.4-.5-2.4-1.4-1.2-1-2-2.2-2.2-2.8-.3-.7-.1-1.5.1-1.9Z" fill="currentColor" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const supportTiers = [
  {
    name: "Basic",
    fit: "For occasional technical assistance and routine website care.",
    items: [
      "Minor website content updates",
      "Basic troubleshooting and bug fixes",
      "Routine functionality checks",
      "Deployment issue assistance",
      "Basic security and software updates",
      "General technical guidance",
    ],
  },
  {
    name: "Standard",
    fit: "For businesses that depend on their website or application every day.",
    items: [
      "Everything in Basic",
      "Regular website and application maintenance",
      "Database health checks and troubleshooting",
      "Performance and speed optimisation",
      "Backup monitoring and recovery assistance",
      "More comprehensive bug fixing and minor improvements",
    ],
  },
  {
    name: "Premium",
    fit: "For more demanding software, integrations and infrastructure needs.",
    items: [
      "Everything in Standard",
      "Priority technical support",
      "Advanced troubleshooting and system maintenance",
      "Database optimisation and monitoring",
      "Security reviews and updates",
      "Deployment, cloud and integration assistance",
      "Agreed feature enhancements and consultations",
    ],
  },
];

function Support() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="support"
      className="support-plans-section relative border-y border-white/[.07] py-24 sm:py-28 md:py-36 section-grid-bg"
    >
      <div className="section-shell">
        <div className="support-plans-layout">
          <div className="support-plans-intro">
            <SectionLabel>Ongoing care</SectionLabel>
            <h2 className="display support-plans-heading mt-6">
              Built to work. <span>Supported to last.</span>
            </h2>
            <p className="support-plans-intro-copy">
              Launch is not always the end of the work. We provide maintenance
              and technical support to help keep websites and digital systems
              functional, secure and up to date.
            </p>
            <p className="support-plans-scope-note">
              Support can be arranged monthly or as a one-time engagement. Scope
              and fees depend on the system, complexity and support frequency.
            </p>
            <a
              href="#contact"
              className="support-plans-intro-link text-link-underline"
            >
              Talk through support options <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="support-plans-grid" aria-label="Ongoing care plans">
            {supportTiers.map((tier, index) => (
              <motion.article
                key={tier.name}
                className={`support-plan-card support-plan-card--${tier.name.toLowerCase()}`}
                aria-labelledby={`support-plan-${tier.name.toLowerCase()}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.52,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
              >
                <div className="support-plan-card__topline">
                  <span className="support-plan-card__level">{tier.name} support</span>
                  <span className="support-plan-card__signal" aria-hidden="true">
                    <span />
                  </span>
                </div>

                <div className="support-plan-card__heading">
                  <h3 id={`support-plan-${tier.name.toLowerCase()}`}>{tier.name}</h3>
                  <p>{tier.fit}</p>
                </div>

                <div className="support-plan-card__divider" />

                <div className="support-plan-card__features-wrap">
                  <p className="support-plan-card__features-label">What&apos;s included</p>
                  <ul className="support-plan-card__features" aria-label={`${tier.name} support features`}>
                    {tier.items.map((item) => (
                      <li key={item}>
                        <span className="support-plan-card__feature-mark" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none">
                            <path d="m3.5 8.2 2.8 2.7 6.2-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={() => {
                    if (posthog.__loaded)
                      posthog.capture("support_tier_inquiry_started", {
                        tier: tier.name,
                      });
                  }}
                  className="support-plan-card__cta"
                >
                  <span>Ask about {tier.name}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="support-custom-callout">
          <div className="support-custom-callout__copy">
            <span className="support-custom-callout__eyebrow">Outside these plans</span>
            <h3>Need something more specific?</h3>
            <p>
              Custom maintenance arrangements can be shaped around your system
              and support requirements.
            </p>
          </div>
          <a href="#contact" className="support-custom-callout__link">
            Talk through a custom plan <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

const faqItems = [
  {
    question: "What digital services does Hempon Group offer?",
    answer:
      "We work across website design and development, custom software, business systems, mobile and web applications, software customisation, automation, maintenance and technical support. The right approach depends on the business problem and the people who will use the solution.",
  },
  {
    question: "What types of websites can you build?",
    answer:
      "Our website work includes business and corporate websites, e-commerce experiences, professional portfolio websites and custom web applications such as dashboards, customer portals and administrative systems. Scope is shaped around your goals, brand, required functionality and budget.",
  },
  {
    question: "Can you improve a website or application we already have?",
    answer:
      "Yes. We can assess an existing website or application and discuss improvements such as design and usability updates, performance, bug fixes, new functionality, integrations, security and maintenance. The first step is understanding the current system and the changes you need.",
  },
  {
    question: "What should I share when requesting a custom project?",
    answer:
      "A useful starting point is the project type, what your business does, the problem you want to solve, the main features you have in mind, preferred platform, approximate budget and expected timeline. You do not need every detail figured out before contacting us — we can help refine the idea.",
  },
  {
    question: "How do quotations and project timelines work?",
    answer:
      "We first understand your requirements, identify the likely features and integrations, assess scope and complexity, then prepare a quotation. Timelines depend on the agreed scope and are discussed before work begins. Final deliverables, pricing and timelines are agreed after discovery.",
  },
  {
    question: "Do you provide ongoing maintenance and technical support?",
    answer:
      "Yes. Basic support covers occasional updates, routine checks and basic troubleshooting. Standard adds regular maintenance, database health checks, performance work and backup monitoring. Premium adds priority support, advanced troubleshooting, security reviews, infrastructure and integration assistance, plus agreed enhancements. Custom and one-time arrangements are also available.",
  },
  {
    question: "Can you help with domains, hosting, email and deployment?",
    answer:
      "We can assist with hosting and deployment, domain registration and DNS configuration, SSL certificates, business email setup, website migration, backups and ongoing hosting support. The exact work depends on your current provider and requirements.",
  },
  {
    question: "How much do your software products and custom projects cost?",
    answer:
      "Software pricing depends on the product, features, subscription or licensing arrangement and support required. Custom development is quoted according to complexity, platforms, features, database and integration requirements, implementation effort and ongoing maintenance. Contact us for current product pricing or a project quotation; we do not publish unverified prices here.",
  },
  {
    question: "How can I pay for services in Kenya?",
    answer:
      "M-Pesa is our primary payment method for customers in Kenya. For custom projects, payment milestones and terms are agreed before development begins. Always confirm payment instructions through official Hempon Group communication channels.",
  },
  {
    question: "Who do you work with, and where?",
    answer:
      "We work with entrepreneurs, startups, small and medium-sized businesses, established organisations and individuals across different industries. Hempon Group is based in Mombasa, Kenya, and works beyond borders.",
  },
];

function FAQ() {
  return (
    <section
      id="faq"
      className="relative border-y border-white/[.07] bg-[#090c11] py-24 sm:py-28 md:py-36 section-grid-bg"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionLabel>Good to know</SectionLabel>
            <h2 className="display mt-6 text-5xl leading-[.94] sm:text-6xl md:text-7xl">
              A few useful <span className="text-white/25">answers.</span>
            </h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/42 md:text-base">
              A starting point for common questions about working with Hempon
              Group, our services and ongoing support.
            </p>
            <a
              href="#contact"
              className="text-link-underline mt-8 inline-flex text-sm font-semibold text-[var(--accent)] transition hover:text-white"
            >
              Still have a question? Talk to us ↗
            </a>
          </div>
          <div className="divide-y divide-white/[.09] border-y border-white/[.09]">
            {faqItems.map((item, index) => (
              <details
                key={item.question}
                className="group py-5 sm:py-6"
                onToggle={(event) => {
                  if (event.currentTarget.open && posthog.__loaded) {
                    posthog.capture("faq_item_opened", {
                      question: item.question,
                      index: index + 1,
                    });
                  }
                }}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-left text-sm font-semibold leading-6 text-white/78 marker:hidden transition hover:text-white sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="mono mr-3 text-[10px] text-[var(--accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-xl font-normal text-white/35 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pl-8 pr-8 pt-4 text-sm leading-7 text-white/45">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-28 md:py-40"
    >
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="section-shell relative">
        <div className="rounded-[32px] border border-white/[.09] bg-[#0a0e14]/82 p-5 sm:p-8 md:p-12 lg:p-14">
          <div className="max-w-4xl">
            <SectionLabel>Start a conversation</SectionLabel>
            <h2 className="display mt-6 max-w-4xl text-5xl leading-[.9] sm:text-6xl md:text-8xl">
              Have a problem
              <br />
              <span className="text-gradient">worth building?</span>
            </h2>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/42 md:text-base">
              Share what you are trying to improve. A few details will help us
              understand the challenge and prepare for a useful first
              conversation. Final scope, pricing and timelines are agreed after
              discovery.
            </p>
          </div>
          <div className="mt-10 grid gap-5 xl:grid-cols-[1.35fr_.65fr] xl:items-start">
            <ProjectEnquiryForm />
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <a
                href="mailto:hempongroup@gmail.com?subject=Project%20enquiry"
                onClick={() => {
                  if (posthog.__loaded)
                    posthog.capture("contact_email_opened", {
                      location: "contact_section",
                    });
                }}
                className="magnetic-card contact-link group block rounded-[22px] border border-white/10 bg-white/[.035] p-5 transition hover:border-white/25 hover:bg-white/[.055]"
              >
                <div className="mono text-[10px] uppercase tracking-[.2em] text-white/32">
                  Prefer email?
                </div>
                <div className="mt-3 break-all text-base font-semibold sm:text-lg">
                  hempongroup@gmail.com
                </div>
                <div className="mt-5 flex items-center justify-between text-sm text-white/35">
                  <span>Open email draft</span>
                  <span className="text-xl transition group-hover:translate-x-1 group-hover:text-white">
                    ↗
                  </span>
                </div>
              </a>
              <a
                href="https://wa.me/254738219953?text=Hello%20Hempon%20Group%2C%20I%27d%20like%20to%20discuss%20a%20project."
                onClick={() => {
                  if (posthog.__loaded)
                    posthog.capture("contact_whatsapp_opened", {
                      location: "contact_section",
                    });
                }}
                target="_blank"
                rel="noreferrer"
                className="magnetic-card contact-link group block rounded-[22px] border border-[#25D366] bg-[#25D366] p-5 font-bold text-black transition hover:border-[#20bd5a] hover:bg-[#20bd5a]"
              >
                <div className="mono text-[10px] uppercase tracking-[.2em] text-black">
                  WhatsApp
                </div>
                <div className="mt-3 text-base font-bold sm:text-lg">
                  +254 738 219 953
                </div>
                <div className="mt-5 flex items-center justify-between text-sm text-black">
                  <span>Message Hempon Group</span>
                  <span className="text-xl transition group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </a>
              <p className="px-1 text-xs leading-5 text-white/30 sm:col-span-2 xl:col-span-1">
                No commitment at this stage. We will review your enquiry and
                follow up using the contact details you provide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const footerGroups = [
    {
      title: "Explore",
      links: [
        ["Work", "#work"],
        ["Capabilities", "#capabilities"],
        ["Process", "#process"],
        ["About", "#about"],
        ["Starting points", "#pricing"],
        ["Maintenance & support", "#support"],
        ["FAQs", "#faq"],
      ],
    },
    {
      title: "Connect",
      links: [
        ["Tell us what you’re planning", "#contact"],
        ["Email us", "mailto:hempongroup@gmail.com"],
        [
          "WhatsApp",
          "https://wa.me/254738219953?text=Hello%20Hempon%20Group%2C%20I%27d%20like%20to%20discuss%20a%20project.",
        ],
      ],
    },
    {
      title: "Quick links",
      links: [
        ["Services", "/services"],
        ["Products", "/products"],
        ["Our Work", "/case-studies"],
        ["Industries", "/industries"],
        ["Insights", "/insights"],
        ["Hempon Portfolio", "https://portfolio.hempongroup.co.ke/"],
        ["Landlord Ledger", "https://ledger.hempongroup.co.ke/"],
        ["Farmora", "https://farmora.hempongroup.co.ke/"],
        ["InvoiceEasy", "https://downloads.hempongroup.co.ke/invoice-easy/"],
        ["DevPilot", "https://downloads.hempongroup.co.ke/devpilot/"],
        ["FinAI", "https://downloads.hempongroup.co.ke/finai/"],
        [
          "Website Creation",
          "https://downloads.hempongroup.co.ke/website-creation/",
        ],
        ["Downloads", "https://downloads.hempongroup.co.ke/"],
      ],
    },
  ];
  const socialOrder = ["Facebook", "TikTok", "Instagram", "LinkedIn", "X"];
  const socialLinks = socialOrder
    .map((label) => socials.find(([name]) => name === label))
    .filter(Boolean) as string[][];

  return (
    <footer className="footer-premium site-footer-frame relative isolate overflow-hidden pt-20 sm:pt-24">
      <div
        aria-hidden="true"
        className="footer-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="grid-bg pointer-events-none absolute inset-0 opacity-35"
      />
      <div className="section-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="mb-16 border-b border-white/[.09] pb-12 sm:mb-20 sm:pb-16"
        >
          <div className="mono text-[10px] font-bold uppercase tracking-[.28em] text-[var(--accent)]">
            A good place to begin
          </div>
          <div className="mt-5 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <h2 className="display max-w-4xl text-5xl leading-[.94] sm:text-6xl md:text-7xl">
              Have something
              <br />
              <span className="text-gradient">worth building?</span>
            </h2>
            <div className="max-w-sm">
              <p className="text-sm leading-7 text-white/55">
                Tell us what your business needs. We’ll help you find a
                practical way forward.
              </p>
              <button
                type="button"
                onClick={() => setEnquiryModalOpen(true)}
                className="magnetic-control quiet-cta arrow-push mt-6 inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-bold transition-all"
              >
                Tell us what you’re planning <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid justify-items-center gap-12 pb-14 text-center sm:grid-cols-2 sm:justify-items-center lg:grid-cols-[1.2fr_.75fr_.8fr_1fr_1fr] lg:items-start lg:justify-items-stretch lg:gap-10 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <a href="#top" className="inline-flex items-center gap-3">
              <Image
                src="/assets/logo.svg"
                alt="Hempon Group"
                width={170}
                height={56}
                className="h-auto w-[145px] invert sm:w-[170px]"
                style={{ height: "auto" }}
                loading="eager"
              />
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              Digital engineering for businesses that want their technology to
              do more.
            </p>

            <a
              href="mailto:hempongroup@gmail.com"
              className="text-link-underline mt-5 block w-fit text-sm font-semibold text-white/95"
            >
              hempongroup@gmail.com
            </a>

            <a
              href="https://github.com/Magatijoel9620"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-control mt-4 flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/[.12] bg-white/[.025] px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-4"
                fill="currentColor"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.75-1.32-3.75-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.04 3.23 1.55.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.24-5.11 5.51.4.35.75 1.02.75 2.06V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </motion.div>

          {footerGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 + index * 0.1 }}
              className="flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <h3 className="text-sm font-bold tracking-wide text-white">
                {group.title}
              </h3>
              <div className={`mt-6 grid justify-items-center gap-3.5 text-sm font-medium text-white/58 lg:justify-items-start ${group.title === "Quick links" ? "footer-quick-links" : ""}`}>
                {group.links.map(([label, href]) =>
                  label === "Tell us what you’re planning" ? (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        if (posthog.__loaded)
                          posthog.capture("project_enquiry_modal_opened", {
                            service: "Not sure yet",
                            source_page: "/",
                            source: "homepage_footer",
                          });
                        setEnquiryModalOpen(true);
                      }}
                      className="text-link-underline arrow-push w-fit text-left"
                    >
                      {label} <span aria-hidden="true">↗</span>
                    </button>
                  ) : (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className={`text-link-underline w-fit ${href.startsWith("http") ? "arrow-push" : ""}`}
                    >
                      {label}
                      {href.startsWith("http") ? <span aria-hidden="true">↗</span> : ""}
                    </a>
                  ),
                )}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <h3 className="text-sm font-bold tracking-wide text-white">
              Follow Hempon
            </h3>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {socialLinks.map(([label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Hempon Group on ${label}`}
                  title={label}
                  className="magnetic-control arrow-ring inline-flex size-11 items-center justify-center rounded-full border border-white/[.13] bg-white/[.035] text-white/75 transition-all hover:border-[var(--accent)]/55 hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
                >
                  <SocialIcon label={label} />
                </a>
              ))}
            </div>
            <div className="mt-8 w-full border-t border-white/[.09] pt-5 text-center lg:text-left">
              <div className="text-xs font-bold uppercase tracking-[.18em] text-white/95">
                Based in
              </div>
              <p className="mt-3 text-sm leading-6 text-white/55">
                Mombasa, Kenya
                <br />
                Working beyond borders.
              </p>
              <button
                type="button"
                onClick={() => setEnquiryModalOpen(true)}
                className="text-link-underline arrow-push mt-4 inline-flex text-sm font-semibold text-[var(--accent)] transition hover:text-white"
              >
                Have a project in mind? <span aria-hidden="true">↗</span>
              </button>
            </div>
          </motion.div>
        </div>

        <div id="footer-legal" className="border-t border-white/[.1] py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-xs font-semibold uppercase tracking-[.12em] text-white/68 lg:flex-row lg:items-center lg:text-left">
            <span>
              © {new Date().getFullYear()} Hempon Group. All rights reserved.
            </span>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
              <a href="/privacy-policy" className="footer-legal-link transition hover:text-white">
                Privacy
              </a>
              <a href="/terms" className="footer-legal-link transition hover:text-white">
                Terms
              </a>
              <span className="text-white/30">Digital Engineering · Kenya</span>
            </div>
          </div>
        </div>
      </div>
      <ProjectEnquiryModal
        open={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        source="homepage_footer"
      />
    </footer>
  );
}

function MobileWhatsAppButton({ hidden }: { hidden: boolean }) {
  return (
    <a
      href="https://wa.me/254738219953?text=Hello%20Hempon%20Group%2C%20I%27d%20like%20to%20discuss%20a%20project."
      onClick={() => {
        if (!posthog.__loaded) return;

        posthog.capture("contact_whatsapp_opened", {
          location: "mobile_cta",
        });
      }}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Hempon Group on WhatsApp"
      className={`fixed bottom-4 left-3.5 z-40 inline-flex max-w-[calc(100vw-110px)] items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-[#20bd5a] sm:hidden ${hidden ? "max-sm:hidden" : ""}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-5 shrink-0"
      >
        <path
          d="M20 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.4A8.4 8.4 0 1 1 20 11.5Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
        <path
          d="M8.5 8.5c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.6 1.4c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.8 1.1 1.4 2 1.8.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.3.6c.2.1.3.2.3.4 0 .3-.2 1-.7 1.3-.5.4-1 .5-1.6.3-.6-.2-1.4-.5-2.4-1.4-1.2-1-2-2.2-2.2-2.8-.3-.7-.1-1.5.1-1.9Z"
          fill="currentColor"
        />
      </svg>
      <span className="truncate">Ask us on WhatsApp</span>
    </a>
  );
}

export default function Home() {
  const workRef = useRef<HTMLDivElement>(null);
  const [footerLegalVisible, setFooterLegalVisible] = useState(false);

  useEffect(() => {
    const legalFooter = document.getElementById("footer-legal");
    if (!legalFooter) return;

    const observer = new IntersectionObserver(([entry]) =>
      setFooterLegalVisible(entry.isIntersecting),
    );
    observer.observe(legalFooter);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        ".magnetic-card, .magnetic-control, a, button",
      );
      if (!target) return;
      if (
        !target.classList.contains("magnetic-card") &&
        !target.classList.contains("magnetic-control")
      ) {
        const radius = Number.parseFloat(
          window.getComputedStyle(target).borderTopLeftRadius,
        );
        if (!Number.isFinite(radius) || radius < 12) return;
        target.classList.add("magnetic-control");
      }
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const strength = target.classList.contains("magnetic-card") ? 5 : 3;
      target.style.setProperty("--mag-x", `${x * strength}px`);
      target.style.setProperty("--mag-y", `${y * strength}px`);
    };
    const onPointerOut = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        ".magnetic-card, .magnetic-control, a, button",
      );
      if (target && !target.contains(event.relatedTarget as Node | null)) {
        target.style.setProperty("--mag-x", "0px");
        target.style.setProperty("--mag-y", "0px");
      }
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, []);
  const { scrollYProgress } = useScroll({
    target: workRef,
    offset: ["start end", "end start"],
  });
  const scale = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.98]),
    { stiffness: 80, damping: 20 },
  );
  const { scrollYProgress: pageProgress } = useScroll();
  return (
    <div id="top" className="noise relative min-h-screen bg-[var(--bg)]">
      <MarketingPageAnalytics />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[var(--accent)]"
        style={{ scaleX: pageProgress }}
      />
      <Nav />
      <CampaignSlot placement="below_navigation" />
      <Hero />
      <CampaignSlot placement="homepage_hero" />
      <Reveal>
        <Services />
      </Reveal>
      <div ref={workRef} style={{ transform: "translateZ(0)" }}>
        <motion.div style={{ scale }}>
          <Work />
        </motion.div>
      </div>
      <Reveal>
        <Insights />
      </Reveal>
      <CampaignSlot placement="inline" />
      <Reveal>
        <Process />
      </Reveal>
      <Reveal distance={34}>
        <About />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <Pricing />
      </Reveal>
      <Reveal>
        <Support />
      </Reveal>
      <Reveal>
        <FAQ />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
      <Footer />
      <MobileWhatsAppButton hidden={footerLegalVisible} />
      <BackToTop hideOnMobile={footerLegalVisible} />
    </div>
  );
}

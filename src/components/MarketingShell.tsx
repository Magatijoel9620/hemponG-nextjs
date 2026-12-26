"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BackToTop from "@/components/BackToTop";
import MarketingPageAnalytics from "@/components/MarketingPageAnalytics";
import { CampaignSlot } from "@/components/campaigns/CampaignRenderer";

const serviceLinks = [
  ["Websites", "/services/websites"],
  ["Business Systems", "/services/business-systems"],
  ["Mobile Apps", "/services/mobile-apps"],
  ["Automation", "/services/automation"],
  ["AI Experiences", "/services/ai-experiences"],
  ["Digital Products", "/services/digital-products"],
] as const;

export default function MarketingShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [navHidden, setNavHidden] = useState(false);
  const isServicePage = pathname === "/services" || pathname.startsWith("/services/");
  const isProductPage = pathname === "/products" || pathname.startsWith("/products/");
  const isWorkPage = pathname === "/case-studies" || pathname.startsWith("/case-studies/");
  const isIndustryPage = pathname === "/industries" || pathname.startsWith("/industries/");
  const isInsightsPage = pathname === "/insights";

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

  return (
    <div id="top" className="noise min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <MarketingPageAnalytics />
      <header className={`nav-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-8 ${navHidden ? "is-hidden" : "is-visible"}`}>
        <div className="nav-shell mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border border-white/[.12] bg-white/[.035]">
              <Image src="/assets/logo/logo_round.png" alt="Hempon Group" width={36} height={36} className="h-full w-full object-cover" />
            </span>
            <span className="whitespace-nowrap text-[clamp(11px,3.8vw,16px)] font-bold tracking-[.04em] sm:text-[18px] sm:tracking-[.18em]">HEMPON GROUP</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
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
              <summary aria-current={isServicePage ? "page" : undefined} aria-haspopup="true" className="nav-link flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 transition hover:bg-transparent hover:text-white">
                Services <span className="text-[9px] transition group-open:rotate-180 group-hover:rotate-180 group-focus-within:rotate-180">⌄</span>
              </summary>
              <div className="nav-dropdown-panel absolute left-0 top-full z-[80] w-64 pt-3">
                <div className="rounded-2xl border border-white/[.12] bg-[#0a0e14]/[.98] p-2 shadow-2xl shadow-black/40 backdrop-blur-2xl">
                  <Link href="/services" aria-current={pathname === "/services" ? "page" : undefined} className="arrow-push block min-h-11 rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--accent)] transition hover:bg-white/[.05]">Explore all services <span aria-hidden="true">↗</span></Link>
                  <div className="my-1 border-t border-white/[.08]" />
                  {serviceLinks.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="block rounded-xl px-3 py-2.5 text-sm font-medium text-white/92 transition hover:bg-transparent hover:text-white">{label}</Link>)}
                </div>
              </div>
            </details>
            <Link href="/products" aria-current={isProductPage ? "page" : undefined} className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 transition hover:bg-transparent hover:text-white">Products</Link>
            <Link href="/case-studies" aria-current={isWorkPage ? "page" : undefined} className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 transition hover:bg-transparent hover:text-white">Our Work</Link>
            <Link href="/industries" aria-current={isIndustryPage ? "page" : undefined} className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 transition hover:bg-transparent hover:text-white">Industries</Link>
            <Link href="/insights" aria-current={isInsightsPage ? "page" : undefined} className="nav-link rounded-full px-3 py-2 text-[15.5px] font-medium text-white/95 transition hover:bg-transparent hover:text-white">Insights</Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link href="/#contact" className="quiet-cta arrow-push rounded-full px-3 py-2.5 text-[15px] font-bold sm:px-4 sm:text-[16.5px]">Let’s talk <span aria-hidden="true">↗</span></Link>
            <details className="nav-mobile group relative lg:hidden">
              <summary aria-label="Open navigation menu" className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-white/[.12] bg-white/[.04] text-white/85 [&::-webkit-details-marker]:hidden">
                <span className="text-lg leading-none">☰</span>
              </summary>
              <nav aria-label="Mobile navigation" className="absolute right-0 top-[calc(100%+12px)] max-h-[min(76dvh,560px)] w-[min(88vw,360px)] overflow-y-auto overscroll-contain rounded-2xl border border-white/[.12] bg-[#090d13]/[.98] p-3 shadow-2xl shadow-black/50 backdrop-blur-2xl">
                <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className="mobile-nav-link">Home</Link>
                <details className="mobile-nav-group group">
                  <summary aria-current={isServicePage ? "page" : undefined} className="mobile-nav-link flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">Services <span className="text-white/35 transition group-open:rotate-180 group-hover:rotate-180 group-focus-within:rotate-180">⌄</span></summary>
                  <div className="mb-2 ml-3 grid gap-1 border-l border-white/[.1] pl-3">
                    <Link href="/services" aria-current={pathname === "/services" ? "page" : undefined} className="arrow-push mobile-nav-sub font-semibold text-[var(--accent)]">All services <span aria-hidden="true">↗</span></Link>
                    {serviceLinks.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="mobile-nav-sub">{label}</Link>)}
                  </div>
                </details>
                <Link href="/products" aria-current={isProductPage ? "page" : undefined} className="mobile-nav-link">Products</Link>
                <Link href="/case-studies" aria-current={isWorkPage ? "page" : undefined} className="mobile-nav-link">Our Work</Link>
                <Link href="/industries" aria-current={isIndustryPage ? "page" : undefined} className="mobile-nav-link">Industries</Link>
                <Link href="/insights" aria-current={isInsightsPage ? "page" : undefined} className="mobile-nav-link">Insights</Link>
                <a href="https://portfolio.hempongroup.co.ke/projects" target="_blank" rel="noreferrer" className="arrow-push mobile-nav-link">Portfolio <span aria-hidden="true">↗</span></a>
              </nav>
            </details>
          </div>
        </div>
      </header>
      <main className="inner-page-grid pt-24 sm:pt-28"><CampaignSlot placement="below_navigation" />{children}</main>
      <footer className="inner-page-footer site-footer-frame mt-24 overflow-hidden bg-[#080b0f] py-10 sm:mt-32">
        <div className="section-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-sm font-bold tracking-[.12em]">HEMPON GROUP</p><p className="mt-2 text-sm leading-6 text-white/72">Digital products, websites and business systems.</p></div>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-white/76">
            <Link href="/" className="hover:text-white">Home</Link><Link href="/services" className="hover:text-white">Services</Link><Link href="/products" className="hover:text-white">Products</Link><Link href="/case-studies" className="hover:text-white">Our Work</Link><Link href="/industries" className="hover:text-white">Industries</Link><Link href="/insights" className="hover:text-white">Insights</Link><a href="https://portfolio.hempongroup.co.ke/projects" target="_blank" rel="noreferrer" className="arrow-push hover:text-white">Portfolio <span aria-hidden="true">↗</span></a><a href="mailto:hempongroup@gmail.com" className="hover:text-white">Email Hempon</a><Link href="/#contact" className="arrow-push text-sm text-white/76 transition hover:text-[var(--accent)]">Let’s talk <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  );
}

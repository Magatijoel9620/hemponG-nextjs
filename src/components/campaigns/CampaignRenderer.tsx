"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { catalogue, isCatalogueCampaign, isGlobalPlacement, resolvedPlacement, supportsCampaign, type Campaign, type Placement } from "./campaign-types";
import { useCampaignState } from "./CampaignProvider";

function safeUrl(value: string | null | undefined) {
  if (!value) return null;
  try { const url = new URL(value); return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) ? url.href : null; } catch { return null; }
}
function Countdown({ endsAt }: { endsAt?: string | null }) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const initialTimer = window.setTimeout(() => setNow(Date.now()), 0);
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => { window.clearTimeout(initialTimer); window.clearInterval(timer); };
  }, []);
  if (!endsAt || !now) return null;
  const remaining = Date.parse(endsAt) - now;
  if (!Number.isFinite(remaining) || remaining <= 0) return null;
  const minutes = Math.ceil(remaining / 60_000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const remainder = minutes % 60;
  const label = days ? `${days}d ${hours}h remaining` : hours ? `${hours}h ${remainder}m remaining` : `${remainder}m remaining`;
  return <p className="mt-2 text-xs font-medium text-white/55" aria-label={`Campaign ends in ${label}`} aria-live="off">Ends in {label}</p>;
}

function CampaignCreative({ campaign, onDismiss, className = "", closeCampaign }: { campaign: Campaign; onDismiss: () => void; className?: string; closeCampaign?: () => void }) {
  const p = campaign.presentation;
  const format = p.catalogueFormatId;
  const dimensions = format ? catalogue[format] : undefined;
  const mobileUrl = safeUrl(p.mobileMediaUrl);
  const media = safeUrl(campaign.mediaUrl);
  const variant = p.variant === "emphasis" ? "border-[var(--accent)]/35 bg-[#111a1a]" : p.variant === "minimal" ? "border-white/[.07] bg-[#0a0e14]" : "border-white/[.12] bg-[#0c1219]";
  const surface = p.surface === "glass" ? "backdrop-blur-xl bg-[#0c1219]/90" : p.surface === "solid" ? "bg-[#0c1219]" : p.surface === "outlined" ? "bg-transparent" : variant;
  const formatDevices = format ? catalogue[format].devices : undefined;
  const mobileVisibility = p.mobileLayout === "hidden" ? "max-sm:hidden" : p.responsiveMode === "hide_unsupported" && formatDevices?.length === 1 && formatDevices[0] === "mobile" ? "sm:hidden" : p.responsiveMode === "hide_unsupported" && formatDevices?.length === 2 ? "max-sm:hidden" : "";
  const styles = dimensions && "width" in dimensions ? { width: p.responsive ? "100%" : `${dimensions.width}px`, maxWidth: "100%", aspectRatio: `${dimensions.width}/${dimensions.height}`, minHeight: `min(${dimensions.height}px, 70vh)` } : undefined;
  const cta = safeUrl(campaign.ctaUrl);
  const handleCta = () => { if (p.dismissOnCtaClick) onDismiss(); };
  const alignment = p.alignment === "center" ? "text-center" : p.alignment === "right" ? "text-right" : "text-left";
  const motionClass = p.motion === "subtle" ? "transition-transform duration-300 motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none" : "";
  return <section aria-label={campaign.title || "Campaign"} className={`relative min-w-0 overflow-hidden rounded-2xl border p-4 text-white shadow-[0_18px_55px_rgba(0,0,0,.28)] sm:p-5 ${surface} ${p.typography === "system" ? "font-sans" : ""} ${mobileVisibility} ${className}`} style={styles}>
    {media && p.mobileImage !== "hidden" && <picture className={`mb-3 block max-h-60 w-full overflow-hidden rounded-xl bg-white/[.04] ${p.mobileImage === "thumbnail" ? "max-sm:size-16" : ""}`}>
      {p.responsiveMode === "separate_mobile" && mobileUrl && <source media="(max-width: 639px)" srcSet={mobileUrl} />}
      {/* Campaign media comes from arbitrary property URLs; preserve its natural source ratio. */}
      <img src={media} alt="" loading="lazy" className={`max-h-60 w-full object-contain ${p.mobileImage === "thumbnail" ? "max-sm:size-16 max-sm:object-cover" : ""}`} />
    </picture>}
    <div className={`flex min-w-0 items-start gap-3 ${p.mobileLayout === "compact" ? "max-sm:gap-2" : ""}`}>
      <div className={`min-w-0 flex-1 ${alignment} ${motionClass}`}>{campaign.title && <h2 className="display text-lg leading-tight sm:text-xl">{campaign.title}</h2>}<p className="mt-1 text-sm leading-6 text-white/75 sm:text-base">{campaign.content}</p>
        {cta && campaign.ctaLabel && <a href={cta} target={/^https?:/.test(cta) ? "_blank" : undefined} rel={/^https?:/.test(cta) ? "noopener noreferrer" : undefined} onClick={handleCta} className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[#080b10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">{campaign.ctaLabel}</a>}
        {p.countdown && <Countdown endsAt={campaign.endsAt} />}
      </div>
      {p.dismissible && <button type="button" onClick={closeCampaign ?? onDismiss} aria-label={`Dismiss ${campaign.title || "campaign"}`} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-xl text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">×</button>}
    </div>
  </section>;
}

function AnnouncementRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  const bottom = campaign.presentation.placement === "bottom";
  return <aside className={`pointer-events-none fixed inset-x-0 z-[115] px-3 sm:px-5 ${bottom ? "bottom-[max(.75rem,env(safe-area-inset-bottom))]" : "top-20 sm:top-24"}`} aria-label="Campaign announcement"><div className="pointer-events-auto mx-auto max-w-5xl"><CampaignCreative campaign={campaign} onDismiss={dismiss} className="rounded-xl py-3 sm:py-3" /></div></aside>;
}

function FloatingCardRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  const placement = resolvedPlacement(campaign);
  const position = placement === "center" ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" : placement === "top" ? "right-3 top-20 sm:right-6 sm:top-24" : placement === "bottom" ? "bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 sm:bottom-6 sm:right-6" : "bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))] right-3 sm:bottom-6 sm:right-6";
  const bottomSheet = campaign.presentation.mobileLayout === "bottom_sheet";
  return <aside aria-label="Floating campaign" className={`pointer-events-none fixed z-[110] mx-3 w-[min(27rem,calc(100vw-1.5rem))] sm:mx-6 ${position} ${bottomSheet ? "max-sm:inset-x-0 max-sm:bottom-0 max-sm:left-0 max-sm:right-0 max-sm:top-auto max-sm:mx-0 max-sm:w-full" : ""}`}><div className="pointer-events-auto"><CampaignCreative campaign={campaign} onDismiss={dismiss} className={campaign.format === "promotional_tile" ? "rounded-[26px]" : bottomSheet ? "max-sm:rounded-b-none" : ""} /></div></aside>;
}

function StickyBottomRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  return <aside aria-label="Sticky campaign" className="pointer-events-none fixed inset-x-0 bottom-0 z-[115] px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] sm:px-5"><div className="pointer-events-auto mx-auto max-w-5xl"><CampaignCreative campaign={campaign} onDismiss={dismiss} className="rounded-xl py-2 sm:py-3" /></div></aside>;
}

function DisplayAnchorRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  const bottom = resolvedPlacement(campaign) === "bottom";
  return <aside aria-label="Display campaign" className={`pointer-events-none fixed inset-x-0 z-[108] px-3 ${bottom ? "bottom-[max(.75rem,env(safe-area-inset-bottom))]" : "top-20 sm:top-24"}`}><div className="pointer-events-auto mx-auto w-full max-w-[min(970px,100%)]"><CampaignCreative campaign={campaign} onDismiss={dismiss} className="mx-auto rounded-xl p-3 sm:p-4" /></div></aside>;
}

function SlideInRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  const [entered, setEntered] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLElement>(null);
  const bottomSheet = campaign.presentation.mobileLayout === "bottom_sheet";
  const preset = campaign.presentation.motionPreset ?? campaign.presentation.motion;
  const animate = campaign.presentation.motion !== "none" && preset !== "none";
  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement;
    const frame = requestAnimationFrame(() => setEntered(true));
    const focusFrame = requestAnimationFrame(() => (panel.current?.querySelector<HTMLElement>("button, a") ?? panel.current)?.focus());
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && campaign.presentation.dismissible) {
        setClosing(true);
        closeTimer.current = setTimeout(dismiss, 280);
      }
    };
    document.addEventListener("keydown", keydown);
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(focusFrame); document.removeEventListener("keydown", keydown); if (closeTimer.current) clearTimeout(closeTimer.current); previousFocus.current?.focus(); };
  }, [campaign.presentation.dismissible, dismiss]);
  const close = () => { setClosing(true); closeTimer.current = setTimeout(dismiss, 280); };
  const inPlaceState = !entered || closing ? (preset === "fade" ? "opacity-0" : "scale-95 opacity-0") : (preset === "fade" ? "opacity-100" : "scale-100 opacity-100");
  const panelState = !animate ? "" : preset === "fade" || preset === "scale" ? inPlaceState : bottomSheet ? entered && !closing ? "translate-x-0 max-sm:translate-y-0" : "translate-x-full max-sm:translate-y-full" : entered && !closing ? "translate-x-0" : "translate-x-full";
  const transition = !animate ? "transition-none" : preset === "fade" ? "transition-opacity duration-300 motion-reduce:transition-none" : "transition-transform duration-300 motion-reduce:transition-none";
  return <aside ref={panel} tabIndex={-1} aria-label="Promotional panel" className={`fixed inset-y-0 right-0 z-[125] flex w-[min(26rem,100vw)] items-center bg-[#080b10]/80 p-3 backdrop-blur-sm ${transition} ${bottomSheet ? "max-sm:inset-x-0 max-sm:inset-y-auto max-sm:bottom-0 max-sm:right-auto max-sm:w-full" : ""} ${panelState} ${campaign.presentation.mobileLayout === "hidden" ? "max-sm:hidden" : ""}`}><div className="w-full"><CampaignCreative campaign={campaign} onDismiss={dismiss} closeCampaign={close} />
    {!campaign.presentation.dismissible && <button onClick={close} type="button" aria-label="Close promotional panel" className="mt-3 min-h-10 rounded-full border border-white/20 px-4 text-sm text-white">Close</button>}</div></aside>;
}

function ModalRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  const dialog = useRef<HTMLElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const close = useCallback(() => dismiss(), [dismiss]);
  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement;
    dialog.current?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && campaign.presentation.dismissible) { close(); return; }
      if (event.key !== "Tab" || !dialog.current) return;
      const items = [...dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
      if (!items.length) { event.preventDefault(); dialog.current.focus(); return; }
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", keydown);
    const main = document.querySelector<HTMLElement>("main");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", keydown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus.current && previousFocus.current !== document.body) previousFocus.current.focus();
      else if (main) { main.tabIndex = -1; main.focus(); }
    };
  }, [campaign.presentation.dismissible, close]);
  const full = resolvedPlacement(campaign) === "fullscreen_overlay";
  return <div className={`fixed inset-0 z-[130] grid place-items-center bg-black/75 p-3 backdrop-blur-sm ${campaign.presentation.mobileLayout === "hidden" ? "max-sm:hidden" : ""}`} onMouseDown={(event) => { if (event.target === event.currentTarget && campaign.presentation.dismissible) close(); }}>
    <section ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-label={campaign.title || "Promotion"} className={`max-h-[calc(100dvh-1.5rem)] w-full overflow-y-auto ${full ? "h-full max-w-none" : "max-w-2xl"}`}><CampaignCreative campaign={campaign} onDismiss={close} /></section>
  </div>;
}

function InlineRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  const format = campaign.presentation.catalogueFormatId;
  const alignment = campaign.presentation.alignment === "center" ? "mx-auto" : campaign.presentation.alignment === "right" ? "ml-auto" : "mr-auto";
  return <div className={`my-6 w-full ${alignment}`}><CampaignCreative campaign={campaign} onDismiss={dismiss} className={format === "hero_banner" || format === "billboard" ? "rounded-[26px] p-5 sm:p-8" : ""} /></div>;
}

function SidebarRenderer({ campaign, dismiss }: { campaign: Campaign; dismiss: () => void }) {
  const sticky = resolvedPlacement(campaign) === "sticky_sidebar";
  return <div className={`w-full max-w-full ${sticky ? "lg:sticky lg:top-24" : ""}`}><CampaignCreative campaign={campaign} onDismiss={dismiss} className="mx-auto" /></div>;
}

function CampaignView({ campaign }: { campaign: Campaign }) {
  const { claim, release, dismiss } = useCampaignState();
  const [ownerToken] = useState(() => Symbol(campaign.id));
  const [claimed, setClaimed] = useState(false);
  const dismissCampaign = useCallback(() => dismiss(campaign), [campaign, dismiss]);
  useEffect(() => {
    let observer: MutationObserver | undefined;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let accepted = false;
    const modal = isCatalogueCampaign(campaign) && ["centered_overlay", "fullscreen_overlay"].includes(resolvedPlacement(campaign));
    const attempt = () => {
      if (modal && document.getElementById("hempon-welcome-dialog")) return;
      accepted = claim(campaign, ownerToken);
      setClaimed(accepted);
      observer?.disconnect();
    };
    attempt();
    if (modal && !accepted) {
      observer = new MutationObserver(() => {
        if (!document.getElementById("hempon-welcome-dialog")) {
          observer?.disconnect();
          retryTimer = setTimeout(attempt, 80);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    return () => { observer?.disconnect(); if (retryTimer) clearTimeout(retryTimer); if (accepted) release(campaign.id, ownerToken); };
  }, [campaign, claim, release, ownerToken]);
  if (!claimed) return null;
  const placement = resolvedPlacement(campaign);
  const catalogueCampaign = isCatalogueCampaign(campaign);
  if (catalogueCampaign && (placement === "centered_overlay" || placement === "fullscreen_overlay")) return <ModalRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (catalogueCampaign && placement === "slide_in_edge") return <SlideInRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (catalogueCampaign && placement === "sticky_bottom") return <StickyBottomRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (campaign.format === "announcement_bar") return <AnnouncementRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (catalogueCampaign && ["floating_card", "contextual_card", "promotional_tile"].includes(campaign.presentation.catalogueFormatId) && ["top", "bottom", "center", "floating_corner"].includes(placement)) return <FloatingCardRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (catalogueCampaign && ["top", "bottom"].includes(placement)) return <DisplayAnchorRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (catalogueCampaign && placement === "below_navigation") return <aside className="mx-auto w-[min(100%-1.5rem,1440px)] pt-3"><CampaignCreative campaign={campaign} onDismiss={dismissCampaign} /></aside>;
  if (catalogueCampaign && ["sidebar", "sticky_sidebar"].includes(placement)) return <SidebarRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (catalogueCampaign && ["inline", "homepage_hero"].includes(placement)) return <InlineRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (campaign.format === "in_page_section") return <InlineRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (catalogueCampaign && placement === "floating_corner") return <FloatingCardRenderer campaign={campaign} dismiss={dismissCampaign} />;
  if (!catalogueCampaign && ["floating_card", "contextual_card", "promotional_tile"].includes(campaign.format)) return <FloatingCardRenderer campaign={campaign} dismiss={dismissCampaign} />;
  return null;
}

export function CampaignSlot({ placement }: { placement: Placement }) {
  const { campaigns, loaded } = useCampaignState();
  const items = useMemo(() => campaigns.filter((campaign) => {
    if (!supportsCampaign(campaign)) return false;
    const resolved = resolvedPlacement(campaign);
    if (placement === "sidebar") return resolved === "sidebar" || resolved === "sticky_sidebar";
    return resolved === placement || (!isCatalogueCampaign(campaign) && campaign.format === "in_page_section" && placement === "inline");
  }), [campaigns, placement]);
  if (!loaded) return null;
  return <>{items.map((campaign) => <CampaignView key={campaign.id} campaign={campaign} />)}</>;
}

export default function CampaignRenderer() {
  const { campaigns, loaded } = useCampaignState();
  if (!loaded) return null;
  return <>{campaigns.filter((campaign) => supportsCampaign(campaign) && (!isCatalogueCampaign(campaign) ? campaign.format !== "in_page_section" : isGlobalPlacement(resolvedPlacement(campaign)))).map((campaign) => <CampaignView key={campaign.id} campaign={campaign} />)}</>;
}

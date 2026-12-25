/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useMemo, useState } from "react";

type CampaignFormat =
  | "announcement_bar"
  | "floating_card"
  | "in_page_section"
  | "contextual_card"
  | "promotional_tile";

type Campaign = {
  id: string;
  title?: string;
  content: string;
  ctaLabel?: string | null;
  ctaUrl?: string | null;
  mediaUrl?: string | null;
  format: CampaignFormat;
  presentation: {
    placement: "top" | "bottom" | "center" | "inline";
    variant: "neutral" | "emphasis" | "minimal";
    motion: "none" | "subtle";
    dismissible: boolean;
    responsive: boolean;
    typography: "property" | "system";
  };
  targeting: {
    frequency: "every_visit" | "once_per_session" | "once_per_day" | "once_ever";
    dismissal: "session" | "7_days" | "permanent";
  };
};

type Payload = { campaigns?: Campaign[] };

const STORAGE_PREFIX = "hempon:campaign:";
const SESSION_PREFIX = "hempon:campaign-session:";

function safeUrl(value: string | null | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value, window.location.origin);
    return ["https:", "http:", "mailto:", "tel:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function wasSeen(campaign: Campaign) {
  const key = `${STORAGE_PREFIX}${campaign.id}:seen`;
  try {
    if (campaign.targeting.frequency === "once_ever") return localStorage.getItem(key) === "yes";
    if (campaign.targeting.frequency === "once_per_session") return sessionStorage.getItem(key) === "yes";
    if (campaign.targeting.frequency === "once_per_day") {
      const value = localStorage.getItem(key);
      if (!value) return false;
      return new Date(value).toDateString() === new Date().toDateString();
    }
  } catch {
    return false;
  }
  return false;
}

function isDismissed(campaign: Campaign) {
  const key = `${STORAGE_PREFIX}${campaign.id}:dismissed`;
  try {
    if (campaign.targeting.dismissal === "session") return sessionStorage.getItem(key) === "yes";
    const value = localStorage.getItem(key);
    if (!value) return false;
    if (campaign.targeting.dismissal === "permanent") return value === "yes";
    const dismissedAt = Number(value);
    return Number.isFinite(dismissedAt) && Date.now() - dismissedAt < 7 * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function markSeen(campaign: Campaign) {
  const key = `${STORAGE_PREFIX}${campaign.id}:seen`;
  try {
    if (campaign.targeting.frequency === "once_ever") localStorage.setItem(key, "yes");
    if (campaign.targeting.frequency === "once_per_session") sessionStorage.setItem(key, "yes");
    if (campaign.targeting.frequency === "once_per_day") localStorage.setItem(key, new Date().toISOString());
  } catch {
    // Storage may be unavailable; the campaign remains usable for this visit.
  }
}

function markDismissed(campaign: Campaign) {
  const key = `${STORAGE_PREFIX}${campaign.id}:dismissed`;
  try {
    if (campaign.targeting.dismissal === "session") sessionStorage.setItem(key, "yes");
    if (campaign.targeting.dismissal === "7_days") localStorage.setItem(key, String(Date.now()));
    if (campaign.targeting.dismissal === "permanent") localStorage.setItem(key, "yes");
  } catch {
    // Dismissal still removes the item from the current render.
  }
}

function CampaignItem({
  campaign,
  onDismiss,
}: {
  campaign: Campaign;
  onDismiss: (id: string) => void;
}) {
  const [dismissed, setDismissed] = useState(false);
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    const allowed = !isDismissed(campaign) && !wasSeen(campaign);
    setEligible(allowed);
    if (allowed) markSeen(campaign);
  }, [campaign]);

  const cta = safeUrl(campaign.ctaUrl);
  const media = safeUrl(campaign.mediaUrl);
  if (!eligible || dismissed) return null;

  const { presentation } = campaign;
  const typographyClass = presentation.typography === "system" ? "font-sans" : "";
  const responsiveAttribute = presentation.responsive ? "true" : "false";
  const variantClass =
    presentation.variant === "emphasis"
      ? "border-[var(--accent)]/35 bg-[#111a1a]"
      : presentation.variant === "minimal"
        ? "border-white/[.07] bg-[#0a0e14]"
        : "border-white/[.12] bg-[#0c1219]";
  const motionClass = presentation.motion === "subtle"
    ? "transition duration-300 motion-safe:hover:-translate-y-0.5"
    : "";

  const close = () => {
    markDismissed(campaign);
    setDismissed(true);
    onDismiss(campaign.id);
  };

  const closeButton = presentation.dismissible ? (
    <button
      type="button"
      onClick={close}
      aria-label="Dismiss campaign"
      className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-lg text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      ×
    </button>
  ) : null;

  const content = (
    <div data-responsive={responsiveAttribute} className={`relative flex min-w-0 items-start gap-3 rounded-2xl border p-4 shadow-[0_18px_55px_rgba(0,0,0,.28)] sm:gap-4 sm:p-5 ${variantClass} ${motionClass} ${typographyClass}`}>
      {media && (
        <img
          src={media}
          alt=""
          loading="lazy"
          className="size-16 shrink-0 rounded-xl border border-white/10 object-cover sm:size-20"
        />
      )}
      <div className="min-w-0 flex-1">
        {campaign.title && <h2 className="display text-lg leading-tight text-white sm:text-xl">{campaign.title}</h2>}
        <p className="mt-1 text-sm leading-6 text-white/75 sm:text-base">{campaign.content}</p>
        {cta && campaign.ctaLabel && (
          <a
            href={cta}
            target={cta.startsWith("http") ? "_blank" : undefined}
            rel={cta.startsWith("http") ? "noopener noreferrer" : undefined}
            className="mt-3 inline-flex min-h-10 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[#080b10] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {campaign.ctaLabel}
          </a>
        )}
      </div>
      {closeButton}
    </div>
  );

  const placement = presentation.placement;
  const position = placement === "bottom"
    ? "bottom-4 sm:bottom-6"
    : placement === "center"
      ? "top-1/2 -translate-y-1/2"
      : "top-4 sm:top-6";

  switch (campaign.format) {
    case "announcement_bar":
      return (
        <aside className={`pointer-events-auto fixed inset-x-3 z-[110] mx-auto w-auto max-w-5xl ${position}`} aria-label="Campaign announcement">
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0b1017]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
            <p className="min-w-0 flex-1 text-sm leading-6 text-white/85">{campaign.title ? <><strong className="text-white">{campaign.title} </strong>{campaign.content}</> : campaign.content}</p>
            {cta && campaign.ctaLabel && <a href={cta} target={cta.startsWith("http") ? "_blank" : undefined} rel={cta.startsWith("http") ? "noopener noreferrer" : undefined} className="shrink-0 text-sm font-bold text-[var(--accent)] underline-offset-4 hover:underline">{campaign.ctaLabel}</a>}
            {closeButton}
          </div>
        </aside>
      );
    case "floating_card":
      return (
        <aside className={`pointer-events-auto fixed z-[110] mx-3 w-[min(27rem,calc(100vw-1.5rem))] sm:mx-6 ${placement === "bottom" ? "bottom-4 sm:bottom-6" : placement === "center" ? "top-1/2 -translate-y-1/2" : "top-4 sm:top-6"} ${placement === "inline" ? "bottom-4" : ""} ${placement === "bottom" || placement === "center" ? "right-0" : "right-0"}`} aria-label="Campaign">
          {content}
        </aside>
      );
    case "contextual_card":
      return (
        <aside className={`pointer-events-auto fixed z-[105] mx-3 w-[min(23rem,calc(100vw-1.5rem))] sm:mx-6 ${placement === "bottom" ? "bottom-4 sm:bottom-6" : placement === "center" ? "top-1/2 -translate-y-1/2" : "top-20 sm:top-24"} right-0`} aria-label="Contextual campaign">
          {content}
        </aside>
      );
    case "promotional_tile":
      return (
        <aside className={`pointer-events-auto fixed z-[105] mx-3 w-[min(22rem,calc(100vw-1.5rem))] sm:mx-6 ${placement === "bottom" ? "bottom-4 sm:bottom-6" : "top-24 sm:top-28"} right-0`} aria-label="Promotional campaign">
          {content}
        </aside>
      );
    case "in_page_section":
      return (
        <aside className="pointer-events-auto relative z-[5] mx-auto my-6 w-[min(100%-2rem,1400px)]" aria-label="Campaign">
          {content}
        </aside>
      );
    default:
      return null;
  }
}

export default function CampaignRenderer() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [hidden, setHidden] = useState<string[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/campaigns/active", { cache: "no-store", signal: controller.signal })
      .then((response) => response.ok ? response.json() as Promise<Payload> : null)
      .then((payload) => {
        if (payload && Array.isArray(payload.campaigns)) setCampaigns(payload.campaigns);
      })
      .catch(() => {
        // Campaigns are an enhancement; the website remains fully usable offline.
      })
      .finally(() => setLoaded(true));
    return () => controller.abort();
  }, []);

  const visibleCampaigns = useMemo(
    () => campaigns.filter((campaign) => !hidden.includes(campaign.id)),
    [campaigns, hidden],
  );

  if (!loaded || !visibleCampaigns.length) return null;
  return (
    <>
      {visibleCampaigns.map((campaign) => (
        <CampaignItem
          key={campaign.id}
          campaign={campaign}
          onDismiss={(id) => setHidden((current) => [...current, id])}
        />
      ))}
    </>
  );
}

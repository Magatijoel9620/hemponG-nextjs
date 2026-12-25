import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const CAMPAIGN_API_BASE_URL = process.env.CAMPAIGN_API_BASE_URL;
const HEMPON_CAMPAIGN_API_KEY = process.env.HEMPON_CAMPAIGN_API_KEY;
const PROPERTY_SLUG = process.env.CAMPAIGN_PROPERTY_SLUG ?? "hempon-group";

const formats = new Set([
  "announcement_bar",
  "floating_card",
  "in_page_section",
  "contextual_card",
  "promotional_tile",
]);
const placements = new Set(["top", "bottom", "center", "inline"]);
const variants = new Set(["neutral", "emphasis", "minimal"]);
const motions = new Set(["none", "subtle"]);
const frequencies = new Set(["every_visit", "once_per_session", "once_per_day", "once_ever"]);
const dismissals = new Set(["session", "7_days", "permanent"]);

function unavailable() {
  return NextResponse.json(
    { property: PROPERTY_SLUG, campaigns: [], unavailable: true },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

function sanitizeCampaign(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  const presentation = item.presentation as Record<string, unknown> | null;
  const targeting = item.targeting as Record<string, unknown> | null;

  if (
    typeof item.id !== "string" ||
    typeof item.content !== "string" ||
    typeof item.format !== "string" ||
    !formats.has(item.format) ||
    !presentation ||
    !targeting ||
    typeof presentation.placement !== "string" ||
    !placements.has(presentation.placement) ||
    typeof presentation.variant !== "string" ||
    !variants.has(presentation.variant) ||
    typeof presentation.motion !== "string" ||
    !motions.has(presentation.motion) ||
    typeof presentation.dismissible !== "boolean" ||
    typeof presentation.responsive !== "boolean" ||
    (presentation.typography !== "property" && presentation.typography !== "system") ||
    typeof targeting.frequency !== "string" ||
    !frequencies.has(targeting.frequency) ||
    typeof targeting.dismissal !== "string" ||
    !dismissals.has(targeting.dismissal)
  ) return null;

  const optionalText = (field: unknown) =>
    typeof field === "string" ? field : null;

  return {
    id: item.id,
    title: optionalText(item.title),
    content: item.content,
    ctaLabel: optionalText(item.ctaLabel),
    ctaUrl: optionalText(item.ctaUrl),
    mediaUrl: optionalText(item.mediaUrl),
    format: item.format,
    presentation: {
      placement: presentation.placement,
      variant: presentation.variant,
      motion: presentation.motion,
      dismissible: presentation.dismissible,
      responsive: presentation.responsive,
      typography: presentation.typography,
    },
    targeting: {
      frequency: targeting.frequency,
      dismissal: targeting.dismissal,
    },
  };
}

export async function GET() {
  if (!CAMPAIGN_API_BASE_URL || !HEMPON_CAMPAIGN_API_KEY) return unavailable();

  let base: URL;
  try {
    base = new URL(CAMPAIGN_API_BASE_URL);
    if (base.protocol !== "https:" && base.hostname !== "localhost") return unavailable();
  } catch {
    return unavailable();
  }

  const endpoint = new URL("/api/v1/campaigns/active", base);
  endpoint.searchParams.set("site", PROPERTY_SLUG);
  endpoint.searchParams.set("platform", "web");
  endpoint.searchParams.set("audience", "all");

  try {
    const upstream = await fetch(endpoint, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${HEMPON_CAMPAIGN_API_KEY}`,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });

    if (!upstream.ok) return unavailable();

    const payload: unknown = await upstream.json();
    if (
      !payload ||
      typeof payload !== "object" ||
      !("campaigns" in payload) ||
      !Array.isArray(payload.campaigns)
    ) return unavailable();

    const campaigns = payload.campaigns
      .map(sanitizeCampaign)
      .filter((campaign): campaign is NonNullable<typeof campaign> => campaign !== null);

    return NextResponse.json(
      { property: PROPERTY_SLUG, campaigns },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return unavailable();
  }
}

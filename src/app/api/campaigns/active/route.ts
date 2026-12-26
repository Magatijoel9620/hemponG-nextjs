import { NextResponse } from "next/server";
import { sanitizeCampaign } from "@/components/campaigns/campaign-types";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const CAMPAIGN_API_BASE_URL = process.env.CAMPAIGN_API_BASE_URL;
const HEMPON_CAMPAIGN_API_KEY = process.env.HEMPON_CAMPAIGN_API_KEY;
const PROPERTY_SLUG = process.env.CAMPAIGN_PROPERTY_SLUG ?? "hempon-group";

function unavailable(retryable = false) {
  return NextResponse.json(
    { property: PROPERTY_SLUG, campaigns: [], unavailable: true, retryable },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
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

    if (!upstream.ok) {
      const status = upstream.status;
      return unavailable(status === 408 || status === 425 || status === 429 || status >= 500);
    }

    let payload: unknown;
    try {
      payload = await upstream.json();
    } catch {
      return unavailable();
    }
    if (
      !payload ||
      typeof payload !== "object" ||
      !("campaigns" in payload) ||
      !Array.isArray(payload.campaigns)
    ) return unavailable();
    const upstreamPayload = payload as { campaigns: unknown[]; generatedAt?: unknown };

    const campaigns = upstreamPayload.campaigns
      .map(sanitizeCampaign)
      .filter((campaign): campaign is NonNullable<typeof campaign> => campaign !== null);

    return NextResponse.json(
      { property: PROPERTY_SLUG, generatedAt: typeof upstreamPayload.generatedAt === "string" ? upstreamPayload.generatedAt : undefined, campaigns },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return unavailable(true);
  }
}

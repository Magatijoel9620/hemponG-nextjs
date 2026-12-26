export const legacyFormats = ["announcement_bar", "floating_card", "in_page_section", "contextual_card", "promotional_tile"] as const;

// Catalogue identifiers and placements mirror the central Phase 10-D catalogue.
// Dimensions are catalogue defaults; the delivery API does not return custom dimensions.
export const catalogue = {
  announcement_bar: { devices: ["desktop", "tablet", "mobile"] },
  floating_card: { devices: ["desktop", "tablet", "mobile"] },
  in_page_section: { devices: ["desktop", "tablet", "mobile"] },
  contextual_card: { devices: ["desktop", "tablet", "mobile"] },
  promotional_tile: { devices: ["desktop", "tablet", "mobile"] },
  hero_banner: { devices: ["desktop", "tablet", "mobile"] },
  slide_in_panel: { devices: ["desktop", "tablet", "mobile"] },
  modal_interstitial: { devices: ["desktop", "tablet", "mobile"] },
  medium_rectangle: { width: 300, height: 250, devices: ["desktop", "tablet"] },
  large_rectangle: { width: 336, height: 280, devices: ["desktop", "tablet"] },
  leaderboard: { width: 728, height: 90, devices: ["desktop", "tablet"] },
  large_leaderboard: { width: 970, height: 90, devices: ["desktop", "tablet"] },
  billboard: { width: 970, height: 250, devices: ["desktop", "tablet"] },
  half_page: { width: 300, height: 600, devices: ["desktop", "tablet"] },
  wide_skyscraper: { width: 160, height: 600, devices: ["desktop", "tablet"] },
  standard_skyscraper: { width: 120, height: 600, devices: ["desktop", "tablet"] },
  portrait: { width: 300, height: 1050, devices: ["desktop", "tablet"] },
  full_banner: { width: 468, height: 60, devices: ["desktop", "tablet"] },
  square: { width: 250, height: 250, devices: ["desktop", "tablet"] },
  small_square: { width: 200, height: 200, devices: ["desktop", "tablet"] },
  mobile_leaderboard: { width: 320, height: 50, devices: ["mobile"] },
  narrow_mobile_banner: { width: 300, height: 50, devices: ["mobile"] },
  large_mobile_banner: { width: 320, height: 100, devices: ["mobile"] },
  mobile_interstitial: { width: 320, height: 480, devices: ["mobile"] },
  portrait_interstitial: { width: 1080, height: 1920, devices: ["mobile"] },
} as const;

export const placements = ["top", "bottom", "center", "inline", "below_navigation", "sidebar", "sticky_sidebar", "sticky_bottom", "floating_corner", "slide_in_edge", "centered_overlay", "fullscreen_overlay", "homepage_hero"] as const;
export const responsiveModes = ["same_creative", "separate_mobile", "scale_to_width", "hide_unsupported"] as const;
export const variants = ["neutral", "emphasis", "minimal"] as const;
export const frequencies = ["every_visit", "once_per_session", "once_per_day", "once_ever"] as const;
export const dismissals = ["session", "7_days", "permanent"] as const;
export const legacyPlacements = ["top", "bottom", "center", "inline"] as const;
export type LegacyFormat = typeof legacyFormats[number];
export type CatalogueFormat = keyof typeof catalogue;
export type CampaignFormat = LegacyFormat | CatalogueFormat;
export type Placement = typeof placements[number];
export type ResponsiveMode = typeof responsiveModes[number];

export type Campaign = {
  id: string;
  title: string;
  content: string;
  ctaLabel: string | null;
  ctaUrl: string | null;
  mediaUrl: string | null;
  format: LegacyFormat;
  presentation: {
    placement: typeof legacyPlacements[number];
    alignment?: "left" | "center" | "right";
    variant: typeof variants[number];
    surface?: "default" | "solid" | "outlined" | "glass";
    motion: "none" | "subtle";
    motionPreset?: "none" | "subtle" | "fade" | "slide" | "scale";
    dismissible: boolean;
    dismissOnCtaClick?: boolean;
    responsive: boolean;
    mobileLayout?: "compact" | "full_width" | "bottom_sheet" | "hidden";
    mobileImage?: "thumbnail" | "hidden";
    countdown?: boolean;
    typography: "property" | "system";
    catalogueFormatId?: CatalogueFormat;
    placementId?: Placement;
    responsiveMode?: ResponsiveMode;
    mobileMediaUrl?: string | null;
  };
  targeting: {
    frequency: typeof frequencies[number];
    dismissal: typeof dismissals[number];
  };
  startsAt?: string | null;
  endsAt?: string | null;
};
export type CampaignPayload = { property?: string; campaigns?: Campaign[]; unavailable?: boolean; retryable?: boolean };

export const rendererCapabilities = {
  formats: [...legacyFormats, ...Object.keys(catalogue) as CatalogueFormat[]],
  placements,
  devices: ["desktop", "tablet", "mobile"],
  features: ["overlay", "dialog_accessibility", "hero_slot", "side_rail", "sticky_position", "responsive_creative"],
} as const;

const cataloguePlacementMap: Record<CatalogueFormat, readonly Placement[]> = {
  announcement_bar: ["top", "bottom"], floating_card: ["top", "bottom", "center", "inline", "floating_corner", "sticky_bottom"],
  in_page_section: ["inline"], contextual_card: ["top", "bottom", "center", "inline", "sidebar"],
  promotional_tile: ["top", "bottom", "center", "inline", "sidebar", "homepage_hero"],
  hero_banner: ["homepage_hero", "inline"], slide_in_panel: ["slide_in_edge"], modal_interstitial: ["centered_overlay", "fullscreen_overlay"],
  medium_rectangle: ["inline", "sidebar"], large_rectangle: ["inline", "sidebar"], leaderboard: ["top", "below_navigation", "inline"],
  large_leaderboard: ["top", "below_navigation", "inline"], billboard: ["top", "below_navigation", "homepage_hero"], half_page: ["sidebar", "sticky_sidebar"],
  wide_skyscraper: ["sidebar", "sticky_sidebar"], standard_skyscraper: ["sidebar", "sticky_sidebar"], portrait: ["sidebar"], full_banner: ["top", "below_navigation", "inline"],
  square: ["inline", "sidebar"], small_square: ["inline", "sidebar"], mobile_leaderboard: ["top", "sticky_bottom"], narrow_mobile_banner: ["top", "sticky_bottom"],
  large_mobile_banner: ["top", "sticky_bottom", "inline"], mobile_interstitial: ["centered_overlay", "fullscreen_overlay"], portrait_interstitial: ["fullscreen_overlay"],
};
const catalogueFamilyMap: Record<CatalogueFormat, LegacyFormat> = {
  announcement_bar: "announcement_bar", hero_banner: "in_page_section", floating_card: "floating_card", slide_in_panel: "floating_card",
  modal_interstitial: "contextual_card", in_page_section: "in_page_section", contextual_card: "contextual_card", promotional_tile: "promotional_tile",
  medium_rectangle: "promotional_tile", large_rectangle: "promotional_tile", leaderboard: "promotional_tile", large_leaderboard: "promotional_tile", billboard: "promotional_tile",
  half_page: "promotional_tile", wide_skyscraper: "promotional_tile", standard_skyscraper: "promotional_tile", portrait: "promotional_tile", full_banner: "promotional_tile",
  square: "promotional_tile", small_square: "promotional_tile", mobile_leaderboard: "promotional_tile", narrow_mobile_banner: "promotional_tile", large_mobile_banner: "promotional_tile",
  mobile_interstitial: "promotional_tile", portrait_interstitial: "promotional_tile",
};

export function isCatalogueCampaign(campaign: Campaign): campaign is Campaign & { presentation: Campaign["presentation"] & { catalogueFormatId: CatalogueFormat; placementId: Placement } } {
  return Boolean(campaign.presentation.catalogueFormatId && campaign.presentation.placementId);
}
export function resolvedPlacement(campaign: Campaign): Placement {
  return isCatalogueCampaign(campaign) ? campaign.presentation.placementId : campaign.presentation.placement;
}
export function supportsCampaign(campaign: Campaign) {
  if (isCatalogueCampaign(campaign)) return cataloguePlacementMap[campaign.presentation.catalogueFormatId]?.includes(campaign.presentation.placementId) ?? false;
  return (legacyFormats as readonly string[]).includes(campaign.format) && (legacyPlacements as readonly string[]).includes(campaign.presentation.placement);
}
export function isGlobalPlacement(placement: Placement) {
  return ["top", "bottom", "center", "floating_corner", "sticky_bottom", "slide_in_edge", "centered_overlay", "fullscreen_overlay"].includes(placement);
}
export function isResponsiveEligible(campaign: Campaign, isMobile: boolean) {
  if (isMobile && campaign.presentation.mobileLayout === "hidden") return false;
  if (campaign.presentation.responsiveMode !== "hide_unsupported" || !campaign.presentation.catalogueFormatId) return true;
  const devices: readonly string[] = catalogue[campaign.presentation.catalogueFormatId].devices;
  return isMobile ? devices.includes("mobile") : devices.some((device) => device !== "mobile");
}
export function isRetryableCampaignStatus(status: number) {
  return status === 408 || status === 425 || status === 429 || status >= 500;
}

function isRecord(value: unknown): value is Record<string, unknown> { return Boolean(value && typeof value === "object" && !Array.isArray(value)); }
function optionalEnum<T extends readonly string[]>(value: unknown, options: T): T[number] | undefined {
  return typeof value === "string" && (options as readonly string[]).includes(value) ? value as T[number] : undefined;
}
function safeMedia(value: unknown): string | null | undefined {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;
  try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? url.href : undefined; } catch { return undefined; }
}
function safeCampaignLink(value: unknown) {
  if (typeof value !== "string" || value.length > 2048) return null;
  try { const url = new URL(value); return ["https:", "http:", "mailto:", "tel:"].includes(url.protocol) ? url.href : null; } catch { return null; }
}

/** Sanitizes exactly the active-delivery record shape; unknown optional fields are ignored. */
export function sanitizeCampaign(value: unknown): Campaign | null {
  if (!isRecord(value) || !isRecord(value.presentation) || !isRecord(value.targeting)) return null;
  const p = value.presentation;
  const t = value.targeting;
  const format = optionalEnum(value.format, legacyFormats);
  const placement = optionalEnum(p.placement, legacyPlacements);
  const variant = optionalEnum(p.variant, variants);
  const motion = optionalEnum(p.motion, ["none", "subtle"] as const);
  const typography = optionalEnum(p.typography, ["property", "system"] as const);
  const frequency = optionalEnum(t.frequency, frequencies);
  const dismissal = optionalEnum(t.dismissal, dismissals);
  const catalogueFormatId = optionalEnum(p.catalogueFormatId, Object.keys(catalogue) as CatalogueFormat[]);
  const placementId = optionalEnum(p.placementId, placements);
  if (typeof value.id !== "string" || value.id.length < 1 || value.id.length > 128 || typeof value.title !== "string" || value.title.length > 300 || typeof value.content !== "string" || value.content.length > 5000 || !format || !placement || !variant || !motion || !typography || !frequency || !dismissal || typeof p.dismissible !== "boolean" || typeof p.responsive !== "boolean") return null;
  const rawMedia = safeMedia(value.mediaUrl);
  const rawMobileMedia = safeMedia(p.mobileMediaUrl);
  if (rawMedia === undefined || (p.mobileMediaUrl !== undefined && rawMobileMedia === undefined)) return null;
  const hasCatalogueMetadata = p.catalogueFormatId !== undefined || p.placementId !== undefined;
  if (hasCatalogueMetadata && (!catalogueFormatId || !placementId || catalogueFamilyMap[catalogueFormatId] !== format)) return null;
  if (p.alignment !== undefined && !optionalEnum(p.alignment, ["left", "center", "right"] as const)) return null;
  if (p.surface !== undefined && !optionalEnum(p.surface, ["default", "solid", "outlined", "glass"] as const)) return null;
  if (p.motionPreset !== undefined && !optionalEnum(p.motionPreset, ["none", "subtle", "fade", "slide", "scale"] as const)) return null;
  if (p.mobileLayout !== undefined && !optionalEnum(p.mobileLayout, ["compact", "full_width", "bottom_sheet", "hidden"] as const)) return null;
  if (p.mobileImage !== undefined && !optionalEnum(p.mobileImage, ["thumbnail", "hidden"] as const)) return null;
  if (p.dismissOnCtaClick !== undefined && typeof p.dismissOnCtaClick !== "boolean") return null;
  if (p.countdown !== undefined && typeof p.countdown !== "boolean") return null;
  if (p.mobileMediaUrl !== undefined && rawMobileMedia === undefined) return null;
  if (p.responsiveMode !== undefined && !optionalEnum(p.responsiveMode, responsiveModes)) return null;
  const campaign: Campaign = {
    id: value.id, title: value.title, content: value.content,
    ctaLabel: typeof value.ctaLabel === "string" ? value.ctaLabel.slice(0, 240) : null,
    ctaUrl: safeCampaignLink(value.ctaUrl),
    mediaUrl: rawMedia ?? null, format,
    presentation: {
      placement, variant, motion, dismissible: p.dismissible, responsive: p.responsive, typography,
      ...(p.alignment ? { alignment: p.alignment as Campaign["presentation"]["alignment"] } : {}),
      ...(p.surface ? { surface: p.surface as Campaign["presentation"]["surface"] } : {}),
      ...(p.motionPreset ? { motionPreset: p.motionPreset as Campaign["presentation"]["motionPreset"] } : {}),
      ...(typeof p.dismissOnCtaClick === "boolean" ? { dismissOnCtaClick: p.dismissOnCtaClick } : {}),
      ...(p.mobileLayout ? { mobileLayout: p.mobileLayout as Campaign["presentation"]["mobileLayout"] } : {}),
      ...(p.mobileImage ? { mobileImage: p.mobileImage as Campaign["presentation"]["mobileImage"] } : {}),
      ...(typeof p.countdown === "boolean" ? { countdown: p.countdown } : {}),
      ...(catalogueFormatId && placementId ? { catalogueFormatId, placementId } : {}),
      ...(optionalEnum(p.responsiveMode, responsiveModes) ? { responsiveMode: optionalEnum(p.responsiveMode, responsiveModes) } : {}),
      ...(rawMobileMedia !== undefined ? { mobileMediaUrl: rawMobileMedia } : {}),
    },
    targeting: { frequency, dismissal },
    ...(typeof value.startsAt === "string" && Number.isFinite(Date.parse(value.startsAt)) ? { startsAt: value.startsAt } : {}),
    ...(typeof value.endsAt === "string" && Number.isFinite(Date.parse(value.endsAt)) ? { endsAt: value.endsAt } : {}),
  };
  return supportsCampaign(campaign) ? campaign : null;
}

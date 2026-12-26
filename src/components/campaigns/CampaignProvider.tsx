"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { type Campaign, type CampaignPayload, sanitizeCampaign } from "./campaign-types";

const STORAGE_PREFIX = "hempon:campaign:";
type CampaignState = {
  campaigns: Campaign[];
  loaded: boolean;
  claim: (campaign: Campaign, owner: symbol) => boolean;
  release: (id: string, owner: symbol) => void;
  dismiss: (campaign: Campaign) => void;
};
const Context = createContext<CampaignState | null>(null);
let campaignRequest: Promise<Campaign[]> | null = null;

function loadCampaigns() {
  if (!campaignRequest) {
    campaignRequest = fetch("/api/campaigns/active", { cache: "no-store" })
      .then((response) => response.ok ? response.json() as Promise<CampaignPayload> : null)
      .then((payload) => payload && Array.isArray(payload.campaigns) ? payload.campaigns.map(sanitizeCampaign).filter((item): item is Campaign => item !== null) : [])
      .catch(() => []);
  }
  return campaignRequest;
}

function wasSeen(campaign: Campaign) {
  const key = `${STORAGE_PREFIX}${campaign.id}:seen`;
  try {
    if (campaign.targeting.frequency === "once_ever") return localStorage.getItem(key) === "yes";
    if (campaign.targeting.frequency === "once_per_session") return sessionStorage.getItem(key) === "yes";
    if (campaign.targeting.frequency === "once_per_day") {
      const value = localStorage.getItem(key);
      return Boolean(value && new Date(value).toDateString() === new Date().toDateString());
    }
  } catch { return false; }
  return false;
}
function isDismissed(campaign: Campaign) {
  const key = `${STORAGE_PREFIX}${campaign.id}:dismissed`;
  try {
    if (campaign.targeting.dismissal === "session") return sessionStorage.getItem(key) === "yes";
    const value = localStorage.getItem(key);
    if (!value) return false;
    if (campaign.targeting.dismissal === "permanent") return value === "yes";
    const time = Number(value);
    return Number.isFinite(time) && Date.now() - time < 7 * 86400000;
  } catch { return false; }
}
function markSeen(campaign: Campaign) {
  try {
    const key = `${STORAGE_PREFIX}${campaign.id}:seen`;
    if (campaign.targeting.frequency === "once_ever") localStorage.setItem(key, "yes");
    if (campaign.targeting.frequency === "once_per_session") sessionStorage.setItem(key, "yes");
    if (campaign.targeting.frequency === "once_per_day") localStorage.setItem(key, new Date().toISOString());
  } catch { /* storage is best-effort */ }
}
function markDismissed(campaign: Campaign) {
  try {
    const key = `${STORAGE_PREFIX}${campaign.id}:dismissed`;
    if (campaign.targeting.dismissal === "session") sessionStorage.setItem(key, "yes");
    if (campaign.targeting.dismissal === "7_days") localStorage.setItem(key, String(Date.now()));
    if (campaign.targeting.dismissal === "permanent") localStorage.setItem(key, "yes");
  } catch { /* current-view dismissal still applies */ }
}

export function CampaignProvider({ children }: { children: ReactNode }) {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loaded, setLoaded] = useState(false);
  const activeOwners = useRef(new Map<string, symbol>());
  const ownersSeen = useRef(new Map<string, Set<symbol>>());

  useEffect(() => {
    let current = true;
    void loadCampaigns().then((clean) => {
      if (!current) return;
      setCampaigns(clean.filter((item) => !isDismissed(item) && !wasSeen(item)));
      setLoaded(true);
    });
    return () => { current = false; };
  }, []);

  const claim = useCallback((campaign: Campaign, owner: symbol) => {
    const active = activeOwners.current.get(campaign.id);
    if (active) return active === owner;
    const shownBy = ownersSeen.current.get(campaign.id);
    if (shownBy?.has(owner)) {
      activeOwners.current.set(campaign.id, owner);
      return true;
    }
    if (isDismissed(campaign) || (campaign.targeting.frequency !== "every_visit" && wasSeen(campaign))) return false;
    activeOwners.current.set(campaign.id, owner);
    const set = shownBy ?? new Set<symbol>();
    set.add(owner);
    ownersSeen.current.set(campaign.id, set);
    markSeen(campaign);
    return true;
  }, []);
  const release = useCallback((id: string, owner: symbol) => {
    if (activeOwners.current.get(id) === owner) activeOwners.current.delete(id);
  }, []);
  const dismiss = useCallback((campaign: Campaign) => {
    markDismissed(campaign);
    setCampaigns((current) => current.filter((item) => item.id !== campaign.id));
  }, []);

  const value = useMemo(() => ({ campaigns, loaded, claim, release, dismiss }), [campaigns, loaded, claim, release, dismiss]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCampaignState() {
  const state = useContext(Context);
  if (!state) throw new Error("Campaign components must be rendered inside CampaignProvider.");
  return state;
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { isRetryableCampaignStatus, type Campaign, type CampaignPayload, sanitizeCampaign } from "./campaign-types";

const STORAGE_PREFIX = "hempon:campaign:";
type CampaignState = {
  campaigns: Campaign[];
  loaded: boolean;
  claim: (campaign: Campaign, owner: symbol) => boolean;
  isClaimedBy: (id: string, owner: symbol) => boolean;
  subscribeClaim: (id: string, listener: () => void) => () => void;
  release: (id: string, owner: symbol) => void;
  dismiss: (campaign: Campaign) => void;
};
const Context = createContext<CampaignState | null>(null);
type CampaignLoadResult = { campaigns: Campaign[]; retryable: boolean };
type CampaignFlight = { promise: Promise<CampaignLoadResult>; controller: AbortController; consumers: number; settled: boolean };
let campaignFlight: CampaignFlight | null = null;

const wait = (milliseconds: number, signal: AbortSignal) => new Promise<void>((resolve) => {
  const timer = window.setTimeout(resolve, milliseconds);
  signal.addEventListener("abort", () => { window.clearTimeout(timer); resolve(); }, { once: true });
});

async function requestCampaignsOnce(signal: AbortSignal): Promise<CampaignLoadResult> {
  let response: Response;
  try {
    response = await fetch("/api/campaigns/active", { cache: "no-store", signal });
  } catch {
    return { campaigns: [], retryable: !signal.aborted };
  }
  if (!response.ok) return { campaigns: [], retryable: isRetryableCampaignStatus(response.status) };
  let rawPayload: unknown;
  try {
    rawPayload = await response.json();
  } catch {
    return { campaigns: [], retryable: false };
  }
  if (!rawPayload || typeof rawPayload !== "object" || Array.isArray(rawPayload)) return { campaigns: [], retryable: false };
  const payload = rawPayload as CampaignPayload;
  if (payload.unavailable) return { campaigns: [], retryable: payload.retryable === true };
  if (!Array.isArray(payload.campaigns)) return { campaigns: [], retryable: false };
  return {
    campaigns: payload.campaigns.map(sanitizeCampaign).filter((item): item is Campaign => item !== null),
    retryable: false,
  };
}

function loadCampaigns() {
  if (!campaignFlight) {
    const controller = new AbortController();
    const request = (async (): Promise<CampaignLoadResult> => {
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const result = await requestCampaignsOnce(controller.signal);
        if (!result.retryable || attempt === 2) return result;
        await wait(attempt === 0 ? 750 : 2_000, controller.signal);
        if (controller.signal.aborted) return { campaigns: [], retryable: false };
      }
      return { campaigns: [], retryable: true };
    })().catch(() => ({ campaigns: [], retryable: false }));
    const flight: CampaignFlight = { promise: request, controller, consumers: 0, settled: false };
    campaignFlight = flight;
    void request.then(() => {
      flight.settled = true;
      if (campaignFlight === flight) campaignFlight = null;
    });
  }
  const flight = campaignFlight;
  flight.consumers += 1;
  let released = false;
  return {
    promise: flight.promise,
    release: () => {
      if (released) return;
      released = true;
      flight.consumers -= 1;
      queueMicrotask(() => {
        if (!flight.consumers && !flight.settled) {
          flight.controller.abort();
          if (campaignFlight === flight) campaignFlight = null;
        }
      });
    },
  };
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
  const claimListeners = useRef(new Map<string, Set<() => void>>());

  useEffect(() => {
    let current = true;
    let running = false;
    let recoveryCycles = 0;
    let retryTimer: number | undefined;
    let transientFailure = false;
    const activeReleases = new Set<() => void>();
    const scheduleRecovery = () => {
      if (recoveryCycles >= 2 || retryTimer !== undefined) return;
      retryTimer = window.setTimeout(() => {
        retryTimer = undefined;
        recover();
      }, recoveryCycles === 0 ? 15_000 : 60_000);
    };
    const run = () => {
      if (!current || running) return;
      running = true;
      const request = loadCampaigns();
      activeReleases.add(request.release);
      void request.promise.then((result) => {
        if (!current) return;
        if (result.retryable) {
          transientFailure = true;
          setLoaded(true);
          scheduleRecovery();
          return;
        }
        transientFailure = false;
        setCampaigns(result.campaigns.filter((item) => !isDismissed(item) && !wasSeen(item)));
        setLoaded(true);
      }).finally(() => { request.release(); activeReleases.delete(request.release); running = false; });
    };
    const recover = () => {
      if (!current || !transientFailure || recoveryCycles >= 2 || running) return;
      if (retryTimer !== undefined) { window.clearTimeout(retryTimer); retryTimer = undefined; }
      recoveryCycles += 1;
      run();
    };
    const onVisibility = () => { if (document.visibilityState === "visible") recover(); };
    window.addEventListener("online", recover);
    document.addEventListener("visibilitychange", onVisibility);
    run();
    return () => {
      current = false;
      window.removeEventListener("online", recover);
      document.removeEventListener("visibilitychange", onVisibility);
      if (retryTimer !== undefined) window.clearTimeout(retryTimer);
      activeReleases.forEach((release) => release());
      activeReleases.clear();
    };
  }, []);

  const notifyClaim = useCallback((id: string) => {
    claimListeners.current.get(id)?.forEach((listener) => listener());
  }, []);
  const subscribeClaim = useCallback((id: string, listener: () => void) => {
    const listeners = claimListeners.current.get(id) ?? new Set<() => void>();
    listeners.add(listener);
    claimListeners.current.set(id, listeners);
    return () => {
      listeners.delete(listener);
      if (!listeners.size) claimListeners.current.delete(id);
    };
  }, []);
  const isClaimedBy = useCallback((id: string, owner: symbol) => activeOwners.current.get(id) === owner, []);
  const claim = useCallback((campaign: Campaign, owner: symbol) => {
    const active = activeOwners.current.get(campaign.id);
    if (active) return active === owner;
    const shownBy = ownersSeen.current.get(campaign.id);
    if (shownBy?.has(owner)) {
      activeOwners.current.set(campaign.id, owner);
      notifyClaim(campaign.id);
      return true;
    }
    if (isDismissed(campaign) || (campaign.targeting.frequency !== "every_visit" && wasSeen(campaign))) return false;
    activeOwners.current.set(campaign.id, owner);
    const set = shownBy ?? new Set<symbol>();
    set.add(owner);
    ownersSeen.current.set(campaign.id, set);
    markSeen(campaign);
    notifyClaim(campaign.id);
    return true;
  }, [notifyClaim]);
  const release = useCallback((id: string, owner: symbol) => {
    if (activeOwners.current.get(id) === owner) {
      activeOwners.current.delete(id);
      notifyClaim(id);
    }
  }, [notifyClaim]);
  const dismiss = useCallback((campaign: Campaign) => {
    markDismissed(campaign);
    setCampaigns((current) => current.filter((item) => item.id !== campaign.id));
  }, []);

  const value = useMemo(() => ({ campaigns, loaded, claim, isClaimedBy, subscribeClaim, release, dismiss }), [campaigns, loaded, claim, isClaimedBy, subscribeClaim, release, dismiss]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCampaignState() {
  const state = useContext(Context);
  if (!state) throw new Error("Campaign components must be rendered inside CampaignProvider.");
  return state;
}

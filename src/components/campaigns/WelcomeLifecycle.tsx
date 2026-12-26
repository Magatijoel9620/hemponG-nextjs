"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type WelcomeLifecycleStatus = "pending" | "visible" | "closing" | "complete";
type WelcomeLifecycle = {
  status: WelcomeLifecycleStatus;
  markVisible: () => void;
  markClosing: () => void;
  markComplete: () => void;
};
const Context = createContext<WelcomeLifecycle | null>(null);

export function WelcomeLifecycleProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<WelcomeLifecycleStatus>("pending");
  const markVisible = useCallback(() => setStatus("visible"), []);
  const markClosing = useCallback(() => setStatus("closing"), []);
  const markComplete = useCallback(() => setStatus("complete"), []);
  const value = useMemo(() => ({ status, markVisible, markClosing, markComplete }), [status, markVisible, markClosing, markComplete]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useWelcomeLifecycle() {
  const lifecycle = useContext(Context);
  if (!lifecycle) throw new Error("Welcome experience must be rendered inside WelcomeLifecycleProvider.");
  return lifecycle;
}

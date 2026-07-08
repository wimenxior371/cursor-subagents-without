import type { SavedPlan } from "./types";
import { STORAGE_KEY } from "./types";

export function savePlan(plan: SavedPlan): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
}

export function loadSavedPlan(): SavedPlan | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as SavedPlan;
  } catch {
    return null;
  }
}

export function clearSavedPlan(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

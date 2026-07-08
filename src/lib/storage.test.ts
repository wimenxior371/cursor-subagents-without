import { beforeEach, describe, expect, it } from "vitest";
import { clearSavedPlan, loadSavedPlan, savePlan } from "@/lib/storage";
import type { SavedPlan } from "@/lib/types";
import { STORAGE_KEY } from "@/lib/types";

const samplePlan: SavedPlan = {
  savedAt: "2026-07-08T10:00:00.000Z",
  input: {
    area: "ubud",
    travelStyle: "relaxed",
    dayLength: "full-day",
  },
  itinerary: {
    id: "ubud-relaxed-full-day",
    title: "Slow Ubud Day",
    summary: "A gentle full day.",
    stops: [
      {
        name: "Morning walk",
        estimatedTime: "8:00 – 9:00",
        description: "A calm start.",
      },
    ],
    practicalNote: "Wear comfortable shoes.",
  },
};

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("writes and reads a saved plan from localStorage", () => {
    savePlan(samplePlan);

    const stored = localStorage.getItem(STORAGE_KEY);
    expect(stored).toBeTruthy();

    const loaded = loadSavedPlan();
    expect(loaded?.itinerary.title).toBe("Slow Ubud Day");
    expect(loaded?.input.area).toBe("ubud");
  });

  it("clears the saved plan", () => {
    savePlan(samplePlan);
    clearSavedPlan();
    expect(loadSavedPlan()).toBeNull();
  });
});

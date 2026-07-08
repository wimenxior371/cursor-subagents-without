import { describe, expect, it } from "vitest";
import {
  buildKey,
  fallbackTemplate,
  getItinerary,
  isFormComplete,
  templates,
} from "@/lib/recommendation";
import type { TripInput } from "@/lib/types";

describe("getItinerary", () => {
  it("returns an itinerary for a complete valid input", () => {
    const input: TripInput = {
      area: "ubud",
      travelStyle: "relaxed",
      dayLength: "full-day",
    };

    const result = getItinerary(input);

    expect(result.title).toBe("Slow Ubud Day");
    expect(result.stops.length).toBeGreaterThanOrEqual(3);
    expect(result.stops.length).toBeLessThanOrEqual(5);
    expect(result.summary).toBeTruthy();
    expect(result.practicalNote).toBeTruthy();
    result.stops.forEach((stop) => {
      expect(stop.name).toBeTruthy();
      expect(stop.estimatedTime).toBeTruthy();
      expect(stop.description).toBeTruthy();
    });
  });

  it("returns a safe fallback for unsupported input combinations", () => {
    const input: TripInput = {
      area: "sanur",
      travelStyle: "relaxed",
      dayLength: "half-day",
    };

    const key = buildKey(input.area, input.travelStyle, input.dayLength);
    expect(templates[key]).toBeUndefined();

    const result = getItinerary(input);

    expect(result.title).toBe(fallbackTemplate.title);
    expect(result.stops.length).toBeGreaterThanOrEqual(3);
    expect(result.id).toBe(key);
  });
});

describe("isFormComplete", () => {
  it("returns false when any field is missing", () => {
    expect(isFormComplete("", "relaxed", "full-day")).toBe(false);
    expect(isFormComplete("ubud", "", "full-day")).toBe(false);
    expect(isFormComplete("ubud", "relaxed", "")).toBe(false);
  });

  it("returns true when all fields are selected", () => {
    expect(isFormComplete("ubud", "relaxed", "full-day")).toBe(true);
  });
});

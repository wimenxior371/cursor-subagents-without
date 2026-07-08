export type Area = "sanur" | "ubud" | "seminyak" | "munduk";
export type TravelStyle = "relaxed" | "family" | "adventure";
export type DayLength = "half-day" | "full-day";

export type TripInput = {
  area: Area;
  travelStyle: TravelStyle;
  dayLength: DayLength;
};

export type ItineraryStop = {
  name: string;
  estimatedTime: string;
  description: string;
};

export type Itinerary = {
  id: string;
  title: string;
  summary: string;
  stops: ItineraryStop[];
  practicalNote: string;
};

export type SavedPlan = {
  savedAt: string;
  input: TripInput;
  itinerary: Itinerary;
};

export const AREAS: { value: Area; label: string }[] = [
  { value: "sanur", label: "Sanur" },
  { value: "ubud", label: "Ubud" },
  { value: "seminyak", label: "Seminyak" },
  { value: "munduk", label: "Munduk" },
];

export const TRAVEL_STYLES: { value: TravelStyle; label: string }[] = [
  { value: "relaxed", label: "Relaxed" },
  { value: "family", label: "Family" },
  { value: "adventure", label: "Adventure" },
];

export const DAY_LENGTHS: { value: DayLength; label: string }[] = [
  { value: "half-day", label: "Half day" },
  { value: "full-day", label: "Full day" },
];

export const STORAGE_KEY = "bali-trip-planner-saved-plan";

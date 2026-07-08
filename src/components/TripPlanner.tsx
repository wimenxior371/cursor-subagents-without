"use client";

import { useEffect, useState } from "react";
import { ItineraryResult } from "@/components/ItineraryResult";
import { PlannerForm } from "@/components/PlannerForm";
import { SavedPlanSection } from "@/components/SavedPlanSection";
import { getItinerary, isFormComplete } from "@/lib/recommendation";
import { clearSavedPlan, loadSavedPlan, savePlan } from "@/lib/storage";
import type { Area, DayLength, Itinerary, SavedPlan, TravelStyle } from "@/lib/types";

export function TripPlanner() {
  const [area, setArea] = useState<Area | "">("");
  const [travelStyle, setTravelStyle] = useState<TravelStyle | "">("");
  const [dayLength, setDayLength] = useState<DayLength | "">("");
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [savedPlan, setSavedPlan] = useState<SavedPlan | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [showValidationMessage, setShowValidationMessage] = useState(false);

  const formComplete = isFormComplete(area, travelStyle, dayLength);

  useEffect(() => {
    setSavedPlan(loadSavedPlan());
  }, []);

  function handleGenerate() {
    if (!formComplete) {
      setShowValidationMessage(true);
      return;
    }

    const result = getItinerary({
      area: area as Area,
      travelStyle: travelStyle as TravelStyle,
      dayLength: dayLength as DayLength,
    });
    setItinerary(result);
    setSaveMessage(null);
    setShowValidationMessage(false);
  }

  function handleSave() {
    if (!itinerary || !formComplete) return;

    const plan: SavedPlan = {
      savedAt: new Date().toISOString(),
      input: {
        area: area as Area,
        travelStyle: travelStyle as TravelStyle,
        dayLength: dayLength as DayLength,
      },
      itinerary,
    };

    savePlan(plan);
    setSavedPlan(plan);
    setSaveMessage("Plan saved! It will appear below after reload.");
  }

  function handleClearSaved() {
    clearSavedPlan();
    setSavedPlan(null);
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <header className="text-center lg:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Mini Bali Trip Planner
        </h1>
        <p className="mt-2 text-base text-stone-600 sm:text-lg">
          Get a simple day itinerary for Bali in seconds — no account needed.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <PlannerForm
          area={area}
          travelStyle={travelStyle}
          dayLength={dayLength}
          isComplete={formComplete}
          onAreaChange={setArea}
          onTravelStyleChange={setTravelStyle}
          onDayLengthChange={setDayLength}
          onGenerate={handleGenerate}
          showValidationMessage={showValidationMessage}
        />
        <ItineraryResult
          itinerary={itinerary}
          onSave={handleSave}
          saveMessage={saveMessage}
          canSave={!!itinerary}
        />
      </div>

      <SavedPlanSection savedPlan={savedPlan} onClear={handleClearSaved} />
    </div>
  );
}

import type { SavedPlan } from "@/lib/types";
import { AREAS, DAY_LENGTHS, TRAVEL_STYLES } from "@/lib/types";

type SavedPlanSectionProps = {
  savedPlan: SavedPlan | null;
  onClear: () => void;
};

function labelFor<T extends string>(
  options: { value: T; label: string }[],
  value: T
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

export function SavedPlanSection({ savedPlan, onClear }: SavedPlanSectionProps) {
  if (!savedPlan) {
    return (
      <section
        className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
        aria-label="Saved plan"
        role="region"
      >
        <h2 className="text-lg font-semibold text-stone-900">Saved plan</h2>
        <p className="mt-2 text-sm text-stone-500">
          No plan saved yet. Generate an itinerary and save it to keep your
          latest suggestion here.
        </p>
      </section>
    );
  }

  const { input, itinerary, savedAt } = savedPlan;
  const savedDate = new Date(savedAt).toLocaleString();

  return (
    <section
      className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
      aria-label="Saved plan"
      role="region"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-stone-900">Saved plan</h2>
          <p className="mt-1 text-xs text-stone-500">Saved {savedDate}</p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
        >
          Clear saved plan
        </button>
      </div>

      <p className="mt-4 text-sm text-stone-600">
        {labelFor(AREAS, input.area)} · {labelFor(TRAVEL_STYLES, input.travelStyle)}{" "}
        · {labelFor(DAY_LENGTHS, input.dayLength)}
      </p>

      <h3 className="mt-3 font-medium text-stone-900">{itinerary.title}</h3>
      <p className="mt-1 text-sm text-stone-600">{itinerary.summary}</p>

      <ul className="mt-4 flex flex-col gap-2">
        {itinerary.stops.map((stop, index) => (
          <li key={`${stop.name}-${index}`} className="text-sm text-stone-700">
            <span className="font-medium">{stop.name}</span>
            <span className="text-stone-500"> — {stop.estimatedTime}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

import type { Itinerary } from "@/lib/types";

type ItineraryResultProps = {
  itinerary: Itinerary | null;
  onSave: () => void;
  saveMessage: string | null;
  canSave: boolean;
};

export function ItineraryResult({
  itinerary,
  onSave,
  saveMessage,
  canSave,
}: ItineraryResultProps) {
  if (!itinerary) {
    return (
      <section
        className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-8 text-center"
        aria-label="Itinerary results"
      >
        <p className="text-lg font-medium text-stone-700">
          Your itinerary will appear here
        </p>
        <p className="mt-2 max-w-sm text-sm text-stone-500">
          Complete the form and click generate to see a suggested day plan with
          stops, timing, and practical tips.
        </p>
      </section>
    );
  }

  return (
    <section
      className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
      aria-label="Generated itinerary"
    >
      <header className="border-b border-stone-100 pb-4">
        <h2 className="text-xl font-semibold text-stone-900">
          {itinerary.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">
          {itinerary.summary}
        </p>
      </header>

      <ol className="mt-6 flex flex-col gap-4">
        {itinerary.stops.map((stop, index) => (
          <li
            key={`${stop.name}-${index}`}
            className="rounded-lg bg-stone-50 p-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-medium text-stone-900">
                <span className="mr-2 text-teal-700">{index + 1}.</span>
                {stop.name}
              </h3>
              <span className="text-xs font-medium uppercase tracking-wide text-stone-500">
                {stop.estimatedTime}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {stop.description}
            </p>
          </li>
        ))}
      </ol>

      <aside className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
        <h3 className="text-sm font-semibold text-amber-900">Practical note</h3>
        <p className="mt-1 text-sm leading-relaxed text-amber-800">
          {itinerary.practicalNote}
        </p>
      </aside>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onSave}
          disabled={!canSave}
          className="rounded-lg border border-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-teal-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-stone-300 disabled:text-stone-400"
        >
          Save this plan
        </button>
        {saveMessage && (
          <p className="text-sm font-medium text-teal-700" role="status">
            {saveMessage}
          </p>
        )}
      </div>
    </section>
  );
}

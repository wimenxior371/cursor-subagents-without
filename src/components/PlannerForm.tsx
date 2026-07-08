import type { Area, DayLength, TravelStyle } from "@/lib/types";
import { AREAS, DAY_LENGTHS, TRAVEL_STYLES } from "@/lib/types";

type PlannerFormProps = {
  area: Area | "";
  travelStyle: TravelStyle | "";
  dayLength: DayLength | "";
  isComplete: boolean;
  onAreaChange: (area: Area) => void;
  onTravelStyleChange: (style: TravelStyle) => void;
  onDayLengthChange: (length: DayLength) => void;
  onGenerate: () => void;
  showValidationMessage: boolean;
};

export function PlannerForm({
  area,
  travelStyle,
  dayLength,
  isComplete,
  onAreaChange,
  onTravelStyleChange,
  onDayLengthChange,
  onGenerate,
  showValidationMessage,
}: PlannerFormProps) {
  return (
    <form
      className="flex flex-col gap-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        onGenerate();
      }}
    >
      <div>
        <h2 className="text-lg font-semibold text-stone-900">Plan your day</h2>
        <p className="mt-1 text-sm text-stone-600">
          Choose where you are staying, your travel style, and how much time you
          have.
        </p>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium text-stone-800">Area</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {AREAS.map((option) => (
            <label
              key={option.value}
              className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm transition-colors focus-within:ring-2 focus-within:ring-teal-500 focus-within:ring-offset-2 ${
                area === option.value
                  ? "border-teal-600 bg-teal-50 font-medium text-teal-900"
                  : "border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300"
              }`}
            >
              <input
                type="radio"
                name="area"
                value={option.value}
                checked={area === option.value}
                onChange={() => onAreaChange(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium text-stone-800">
          Travel style
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {TRAVEL_STYLES.map((option) => (
            <label
              key={option.value}
              className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm transition-colors focus-within:ring-2 focus-within:ring-teal-500 focus-within:ring-offset-2 ${
                travelStyle === option.value
                  ? "border-teal-600 bg-teal-50 font-medium text-teal-900"
                  : "border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300"
              }`}
            >
              <input
                type="radio"
                name="travelStyle"
                value={option.value}
                checked={travelStyle === option.value}
                onChange={() => onTravelStyleChange(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium text-stone-800">
          Day length
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {DAY_LENGTHS.map((option) => (
            <label
              key={option.value}
              className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm transition-colors focus-within:ring-2 focus-within:ring-teal-500 focus-within:ring-offset-2 ${
                dayLength === option.value
                  ? "border-teal-600 bg-teal-50 font-medium text-teal-900"
                  : "border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300"
              }`}
            >
              <input
                type="radio"
                name="dayLength"
                value={option.value}
                checked={dayLength === option.value}
                onChange={() => onDayLengthChange(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {showValidationMessage && !isComplete && (
        <p className="text-sm text-amber-700" role="alert">
          Please select an area, travel style, and day length before generating
          your plan.
        </p>
      )}

      <button
        type="submit"
        disabled={!isComplete}
        className="rounded-lg bg-teal-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
      >
        Generate itinerary
      </button>
    </form>
  );
}

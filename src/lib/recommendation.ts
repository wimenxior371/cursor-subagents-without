import type { Area, DayLength, Itinerary, TravelStyle, TripInput } from "./types";

type ItineraryTemplate = Omit<Itinerary, "id">;

const templates: Record<string, ItineraryTemplate> = {
  "ubud-relaxed-full-day": {
    title: "Slow Ubud Day",
    summary:
      "A gentle full day through rice terraces, temples, and calm central Ubud.",
    stops: [
      {
        name: "Tegallalang Rice Terrace Walk",
        estimatedTime: "8:30 – 10:00",
        description:
          "Start early with a short walk along the rice terraces before crowds arrive.",
      },
      {
        name: "Local Coffee & Breakfast",
        estimatedTime: "10:15 – 11:15",
        description:
          "Pause at a warung or cafe for Balinese coffee and a light breakfast.",
      },
      {
        name: "Ubud Palace or Saraswati Temple",
        estimatedTime: "11:30 – 12:45",
        description:
          "Explore central Ubud culture with a visit to the palace or temple gardens.",
      },
      {
        name: "Lunch near Central Ubud",
        estimatedTime: "13:00 – 14:15",
        description:
          "Choose a shaded restaurant on Jalan Raya or Monkey Forest Road.",
      },
      {
        name: "Spa or Calm Viewpoint",
        estimatedTime: "15:00 – 17:00",
        description:
          "Wind down with a spa treatment or a quiet viewpoint overlooking the valley.",
      },
    ],
    practicalNote:
      "Wear light layers and comfortable walking shoes. Grab a driver for the morning terrace stop, then walk around central Ubud after lunch.",
  },
  "sanur-family-half-day": {
    title: "Easy Sanur Morning",
    summary:
      "A family-friendly half day along the beach with gentle activities and plenty of shade.",
    stops: [
      {
        name: "Beach Promenade Walk",
        estimatedTime: "8:00 – 9:00",
        description:
          "Stroll the paved Sanur beach path while the morning is still cool.",
      },
      {
        name: "Shaded Cafe Breakfast",
        estimatedTime: "9:15 – 10:15",
        description:
          "Settle into a beachfront cafe for pancakes, fresh juice, and a break from the sun.",
      },
      {
        name: "Gentle Beach Activity",
        estimatedTime: "10:30 – 11:30",
        description:
          "Let kids paddle in the shallow water or try a short stand-up paddle lesson.",
      },
      {
        name: "Ice Cream or Early Lunch",
        estimatedTime: "11:45 – 12:30",
        description:
          "Finish with a treat stop before heading back for an afternoon rest.",
      },
    ],
    practicalNote:
      "Bring hats, reef-safe sunscreen, and swimwear. Sanur mornings are calm, but plan to be off the beach by midday heat.",
  },
  "seminyak-adventure-full-day": {
    title: "Seminyak Explorer",
    summary:
      "An active full day mixing surf, street food, and sunset energy in Seminyak.",
    stops: [
      {
        name: "Morning Surf Session",
        estimatedTime: "7:00 – 9:00",
        description:
          "Catch beginner-friendly waves at Double Six or Petitenget with a local instructor.",
      },
      {
        name: "Brunch at a Beach Club",
        estimatedTime: "9:30 – 11:00",
        description:
          "Refuel with a hearty brunch and fresh coconut water by the sand.",
      },
      {
        name: "Seminyak Street & Boutiques",
        estimatedTime: "11:30 – 13:00",
        description:
          "Browse local shops and designer boutiques along Oberoi and Kayu Aya.",
      },
      {
        name: "Street Food Lunch",
        estimatedTime: "13:15 – 14:30",
        description:
          "Sample satay, nasi campur, or smoothie bowls from popular local spots.",
      },
      {
        name: "Sunset at the Beach",
        estimatedTime: "17:00 – 18:30",
        description:
          "Return to the coast for golden-hour photos and a relaxed beach bar finish.",
      },
    ],
    practicalNote:
      "Book surf lessons ahead in peak season. Use ride-hail apps between stops — parking near the beach gets tight after lunch.",
  },
  "munduk-relaxed-half-day": {
    title: "Misty Munduk Escape",
    summary:
      "A cool, slow half day in the highlands with waterfalls and mountain views.",
    stops: [
      {
        name: "Lake View Coffee Stop",
        estimatedTime: "8:00 – 9:00",
        description:
          "Start with coffee overlooking Tamblingan or Buyan lake as the mist lifts.",
      },
      {
        name: "Munduk Waterfall Walk",
        estimatedTime: "9:30 – 11:00",
        description:
          "Take a short forest trail to a waterfall — paths can be slippery after rain.",
      },
      {
        name: "Plantation Lunch",
        estimatedTime: "11:30 – 12:30",
        description:
          "Enjoy a simple lunch at a hillside warung with clove or coffee plantation views.",
      },
    ],
    practicalNote:
      "Pack a light rain jacket — Munduk is cooler and wetter than the coast. A private driver is the easiest way to reach trailheads.",
  },
  "ubud-family-full-day": {
    title: "Ubud Family Discovery",
    summary:
      "A balanced family day with animals, crafts, and easy cultural stops.",
    stops: [
      {
        name: "Sacred Monkey Forest",
        estimatedTime: "8:30 – 10:00",
        description:
          "Visit early when paths are quieter and temperatures are comfortable.",
      },
      {
        name: "Balinese Craft Workshop",
        estimatedTime: "10:30 – 12:00",
        description:
          "Try a short batik or wood-carving activity suitable for kids.",
      },
      {
        name: "Family Lunch in Ubud",
        estimatedTime: "12:15 – 13:30",
        description:
          "Pick a restaurant with Indonesian and Western options for picky eaters.",
      },
      {
        name: "Campuhan Ridge Easy Walk",
        estimatedTime: "15:00 – 16:30",
        description:
          "A gentle ridge walk with wide paths and scenic valley views.",
      },
    ],
    practicalNote:
      "Secure bags and sunglasses at the Monkey Forest. Bring insect repellent for the ridge walk in the late afternoon.",
  },
  "seminyak-relaxed-half-day": {
    title: "Seminyak Slow Morning",
    summary:
      "A laid-back half day of beach time, brunch, and browsing without rushing.",
    stops: [
      {
        name: "Sunrise Beach Stroll",
        estimatedTime: "7:30 – 8:30",
        description:
          "Walk the shoreline before the day heats up and beach clubs fill up.",
      },
      {
        name: "Brunch & People-Watching",
        estimatedTime: "9:00 – 10:30",
        description:
          "Settle into a favorite cafe for coffee, pastries, and a slow start.",
      },
      {
        name: "Boutique Window Shopping",
        estimatedTime: "10:45 – 12:00",
        description:
          "Browse a few shops at an easy pace — no need to cover the whole strip.",
      },
      {
        name: "Pool or Beach Lounger",
        estimatedTime: "12:15 – 14:00",
        description:
          "Finish with a dip or lounger session before heading back to your stay.",
      },
    ],
    practicalNote:
      "Reserve brunch spots on weekends. Taxis and ride-hail are plentiful if you want to skip walking in midday heat.",
  },
  "sanur-adventure-full-day": {
    title: "Sanur Active Coast Day",
    summary:
      "A full day of water sports, island views, and coastal exploration from Sanur.",
    stops: [
      {
        name: "Snorkeling or Diving Trip",
        estimatedTime: "7:00 – 10:00",
        description:
          "Join a morning boat trip to nearby reefs — operators depart from Sanur beach.",
      },
      {
        name: "Seafood Lunch on the Beach",
        estimatedTime: "11:00 – 12:15",
        description:
          "Recover with grilled fish and rice at a beachfront warung.",
      },
      {
        name: "Stand-Up Paddle or Kayak",
        estimatedTime: "13:00 – 14:30",
        description:
          "Explore the calm lagoon waters when afternoon winds stay light.",
      },
      {
        name: "Coastal Bike Ride",
        estimatedTime: "15:00 – 16:30",
        description:
          "Cycle the full promenade from north to south Sanur before sunset.",
      },
    ],
    practicalNote:
      "Book water activities the day before during busy season. Bring a dry bag for phones and a change of clothes.",
  },
  "munduk-adventure-full-day": {
    title: "Munduk Highland Trek",
    summary:
      "An adventurous full day of trekking, viewpoints, and mountain village stops.",
    stops: [
      {
        name: "Sunrise Viewpoint Hike",
        estimatedTime: "6:00 – 8:00",
        description:
          "Start early for a short hike to a ridge lookout as the valley wakes up.",
      },
      {
        name: "Twin Lakes Lookout",
        estimatedTime: "8:30 – 10:00",
        description:
          "Visit Tamblingan and Buyan viewpoints with short photo stops.",
      },
      {
        name: "Waterfall Circuit",
        estimatedTime: "10:30 – 12:30",
        description:
          "Link two nearby waterfalls on foot — trails include steps and stream crossings.",
      },
      {
        name: "Village Lunch & Coffee Tasting",
        estimatedTime: "13:00 – 14:15",
        description:
          "Eat locally and sample Munduk-grown coffee before the afternoon leg.",
      },
      {
        name: "Plantation Walk",
        estimatedTime: "14:45 – 16:30",
        description:
          "Finish with a guided walk through clove or vanilla plantations.",
      },
    ],
    practicalNote:
      "Wear trail shoes with grip and bring water. Weather shifts quickly — a rain layer is essential even on sunny mornings.",
  },
};

const fallbackTemplate: ItineraryTemplate = {
  title: "Flexible Bali Day",
  summary:
    "A balanced day plan you can adapt — we did not find an exact match, so here is a versatile outline.",
  stops: [
    {
      name: "Morning Local Breakfast",
      estimatedTime: "8:00 – 9:30",
      description:
        "Start at a nearby warung or cafe and ask staff for their favorite morning spot.",
    },
    {
      name: "Main Sight or Neighborhood Walk",
      estimatedTime: "10:00 – 12:00",
      description:
        "Explore the top attraction or main street closest to where you are staying.",
    },
    {
      name: "Relaxed Lunch Break",
      estimatedTime: "12:30 – 13:45",
      description:
        "Take a long lunch somewhere shaded and recharge before the afternoon.",
    },
    {
      name: "Afternoon Highlight",
      estimatedTime: "15:00 – 17:00",
      description:
        "Pick one more stop — a temple, beach, market, or viewpoint — and keep the pace easy.",
    },
  ],
  practicalNote:
    "This is a fallback plan. Ask your hotel for transport tips and adjust timing based on traffic and weather.",
};

function buildKey(area: Area, style: TravelStyle, length: DayLength): string {
  return `${area}-${style}-${length}`;
}

export function getItinerary(input: TripInput): Itinerary {
  const key = buildKey(input.area, input.travelStyle, input.dayLength);
  const template = templates[key] ?? fallbackTemplate;

  return {
    id: key,
    ...template,
  };
}

export function isFormComplete(
  area: Area | "",
  travelStyle: TravelStyle | "",
  dayLength: DayLength | ""
): boolean {
  return area !== "" && travelStyle !== "" && dayLength !== "";
}

export { templates, fallbackTemplate, buildKey };

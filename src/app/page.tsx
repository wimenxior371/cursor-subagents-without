import { TripPlanner } from "@/components/TripPlanner";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-teal-50/60 to-stone-50 px-4 py-10 sm:px-6 lg:px-8">
      <TripPlanner />
    </main>
  );
}

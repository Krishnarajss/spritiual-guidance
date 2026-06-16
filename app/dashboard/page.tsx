import FeelingCard from "@/components/FeelingCard";

export default function DashboardPage() {
  const feelings = [
    "Stress",
    "Anxiety",
    "Anger",
    "Loneliness",
    "Motivation",
    "Career Confusion",
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-gray-900">
          How are you feeling today?
        </h1>

        <p className="text-gray-600 mt-2 mb-10">
          Select an option to receive spiritual guidance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feelings.map((feeling) => (
            <FeelingCard
              key={feeling}
              title={feeling}
            />
          ))}
        </div>

      </div>

    </main>
  );
}
export default function WhySpiritualGuide() {
  return (
    <section id="why-us">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8b5e34]">
              Why Spiritual Guide?
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              More than an AI chatbot.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-[#756e64]">
              The goal is not simply to generate an answer.
              The goal is to connect authentic spiritual wisdom
              with the real situation of the person asking for
              guidance.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            <Feature
              icon="📖"
              title="Authentic Resources"
              description="Guidance grounded in trusted spiritual texts and commentaries."
            />

            <Feature
              icon="🧭"
              title="Personal Context"
              description="Suggestions are shaped around the user's situation and challenges."
            />

            <Feature
              icon="🌱"
              title="Daily Growth"
              description="Habits and reflections help users turn guidance into action."
            />

            <Feature
              icon="💬"
              title="Ask Freely"
              description="Ask about situations that are difficult to understand or handle."
            />

          </div>

        </div>
      </div>
    </section>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#e8e1d5]">
      <div className="text-2xl">{icon}</div>

      <h3 className="mt-4 font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#756e64]">
        {description}
      </p>
    </div>
  );
}
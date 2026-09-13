export default function QuickActions() {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-[#29251f]">
        Continue your journey
      </h2>

      <p className="mt-2 text-sm text-[#756e64]">
        Choose what you want to focus on today.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {/* Profile */}
        <a
          href="/Profile"
          className="group rounded-2xl border border-[#e8e1d5] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="text-2xl">◯</div>

          <h3 className="mt-5 font-semibold text-[#29251f]">
            My Profile
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#756e64]">
            Tell us about your goals and current challenges.
          </p>
        </a>

        {/* Habits */}
        <a
          href="/habits"
          className="group rounded-2xl border border-[#e8e1d5] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="text-2xl">◷</div>

          <h3 className="mt-5 font-semibold text-[#29251f]">
            Daily Habits
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#756e64]">
            Track the habits that shape your daily life.
          </p>
        </a>

        {/* Reflection */}
        <a
          href="/reflection"
          className="group rounded-2xl border border-[#e8e1d5] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="text-2xl">✎</div>

          <h3 className="mt-5 font-semibold text-[#29251f]">
            Daily Reflection
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#756e64]">
            Reflect on your thoughts, emotions and actions.
          </p>
        </a>

        {/* AI */}
        <a
          href="/ask"
          className="group rounded-2xl border border-[#e8e1d5] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="text-2xl">✦</div>

          <h3 className="mt-5 font-semibold text-[#29251f]">
            Ask Spiritual Guide
          </h3>

          <p className="mt-2 text-sm leading-6 text-[#756e64]">
            Ask questions and receive guidance based on
            authentic wisdom.
          </p>
        </a>

      </div>
    </section>
  );
}
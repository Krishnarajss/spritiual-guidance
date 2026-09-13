export default function ProgressOverview() {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-[#29251f]">
        Your journey
      </h2>

      <p className="mt-2 text-sm text-[#756e64]">
        A simple overview of your progress.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-3">

        {/* Focus */}
        <div className="rounded-2xl border border-[#e8e1d5] bg-white p-6">
          <p className="text-sm text-[#756e64]">
            Focus
          </p>

          <div className="mt-4 flex items-end justify-between">
            <span className="text-3xl font-semibold text-[#29251f]">
              --
            </span>

            <span className="text-xs text-[#8a8176]">
              Today
            </span>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#eee5d6]">
            <div className="h-full w-0 rounded-full bg-[#8b5e34]" />
          </div>
        </div>

        {/* Habits */}
        <div className="rounded-2xl border border-[#e8e1d5] bg-white p-6">
          <p className="text-sm text-[#756e64]">
            Daily Habits
          </p>

          <div className="mt-4 flex items-end justify-between">
            <span className="text-3xl font-semibold text-[#29251f]">
              0/6
            </span>

            <span className="text-xs text-[#8a8176]">
              Completed
            </span>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#eee5d6]">
            <div className="h-full w-0 rounded-full bg-[#8b5e34]" />
          </div>
        </div>

        {/* Reflection */}
        <div className="rounded-2xl border border-[#e8e1d5] bg-white p-6">
          <p className="text-sm text-[#756e64]">
            Reflection
          </p>

          <div className="mt-4 flex items-end justify-between">
            <span className="text-3xl font-semibold text-[#29251f]">
              Not completed
            </span>
          </div>

          <p className="mt-5 text-xs text-[#8a8176]">
            Take a few minutes to reflect on your day.
          </p>
        </div>

      </div>
    </section>
  );
}
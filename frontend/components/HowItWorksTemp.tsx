export default function HowitWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-[#e8e1d5] bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">

        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8b5e34]">
            How it works
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            From your situation to meaningful guidance
          </h2>

          <p className="mt-4 leading-7 text-[#756e64]">
            Spiritual Guide combines your personal context with
            authentic spiritual resources to help you understand
            and respond to life's challenges.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-[#e8e1d5] bg-[#faf8f2] p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8b5e34] text-lg font-semibold text-white">
              01
            </div>

            <h3 className="mt-6 text-xl font-semibold">
              Understand your context
            </h3>

            <p className="mt-3 leading-7 text-[#756e64]">
              Your goals, challenges, habits, reflections and
              current situation help the system understand what
              you are going through.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8e1d5] bg-[#faf8f2] p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8b5e34] text-lg font-semibold text-white">
              02
            </div>

            <h3 className="mt-6 text-xl font-semibold">
              Find authentic wisdom
            </h3>

            <p className="mt-3 leading-7 text-[#756e64]">
              Relevant teachings are retrieved from trusted
              spiritual resources instead of relying only on
              general AI knowledge.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8e1d5] bg-[#faf8f2] p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8b5e34] text-lg font-semibold text-white">
              03
            </div>

            <h3 className="mt-6 text-xl font-semibold">
              Receive practical guidance
            </h3>

            <p className="mt-3 leading-7 text-[#756e64]">
              Understand the wisdom in the context of your
              situation and turn it into practical actions for
              everyday life.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
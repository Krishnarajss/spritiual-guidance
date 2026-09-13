export default function Hero() {
  return (
    <section id="home">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">

        {/* Left side */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#eee5d6] px-4 py-2 text-sm text-[#735333]">
            <span>✦</span>
            <span>Authentic wisdom. Personal guidance.</span>
          </div>

          <h2 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Find clarity in the{" "}
            <span className="text-[#8b5e34]">
              journey of life.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#6f685e]">
            Spiritual Guide helps you find meaningful guidance
            from authentic spiritual wisdom and apply it to the
            challenges you face in everyday life.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/register"
              className="rounded-full bg-[#8b5e34] px-7 py-3.5 font-medium text-white transition hover:bg-[#704a29]"
            >
              Start Your Journey
            </a>

            <a
              href="#how-it-works"
              className="rounded-full border border-[#d8cfc0] bg-white px-7 py-3.5 font-medium transition hover:bg-[#f3eee6]"
            >
              Explore Spiritual Wisdom
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#756e64]">
            <span>✓ Authentic sources</span>
            <span>✓ Personalized guidance</span>
            <span>✓ Context-aware answers</span>
          </div>
        </div>

        {/* Right side */}
        <div className="relative">
          <div className="mx-auto max-w-md rounded-3xl border border-[#e5ddcf] bg-white p-6 shadow-[0_20px_60px_rgba(75,55,30,0.10)]">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8a8176]">
                  Today's guidance
                </p>

                <h3 className="mt-1 text-xl font-semibold">
                  A moment for reflection
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eee5d6] text-xl">
                ✦
              </div>
            </div>

            <div className="rounded-2xl bg-[#faf8f2] p-5">
              <p className="text-sm leading-7 text-[#5f584f]">
                When the mind feels uncertain, focus on the
                action that is within your control rather than
                becoming overwhelmed by the result.
              </p>
            </div>

            <div className="mt-5 border-t border-[#eee7dc] pt-5">
              <p className="text-xs uppercase tracking-widest text-[#9a9185]">
                Your situation
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#eee5d6] px-3 py-1.5 text-xs text-[#735333]">
                  Student
                </span>

                <span className="rounded-full bg-[#eee5d6] px-3 py-1.5 text-xs text-[#735333]">
                  Low focus
                </span>

                <span className="rounded-full bg-[#eee5d6] px-3 py-1.5 text-xs text-[#735333]">
                  Exam pressure
                </span>
              </div>
            </div>

            <button className="mt-6 w-full rounded-xl bg-[#29251f] py-3 text-sm font-medium text-white transition hover:bg-[#403a32]">
              Reflect on this
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
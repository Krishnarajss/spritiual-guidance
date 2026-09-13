export default function CTA() {
  return (
    <section className="px-6 pb-20 lg:px-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#29251f] px-8 py-16 text-center text-white sm:px-16">

        <p className="text-sm uppercase tracking-[0.2em] text-[#d8b98f]">
          Begin your journey
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Sometimes, the right perspective changes everything.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-[#c8c0b5]">
          Explore authentic wisdom, understand your situation,
          and take your next step with greater clarity.
        </p>

        <a
          href="/register"
          className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-medium text-[#29251f] transition hover:bg-[#eee5d6]"
        >
          Start Your Journey
        </a>

      </div>
    </section>
  );
}
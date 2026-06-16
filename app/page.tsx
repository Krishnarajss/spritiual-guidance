import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">

      <div className="text-center max-w-2xl">

        <h1 className="text-6xl font-bold text-gray-900">
          Spiritual Guide
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Discover authentic spiritual wisdom,
          meditation practices, and guidance
          for everyday life.
        </p>

        <Link
          href="/dashboard"
          className="
            inline-block
            mt-8
            px-8
            py-4
            bg-black
            text-white
            rounded-xl
            hover:bg-gray-800
            transition
          "
        >
          Get Started
        </Link>

      </div>

    </main>
  );
}

export default function Navbar() {
  return (
    <nav className="border-b border-[#e8e1d5] bg-[#faf8f2]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

        {/* Logo */}
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Spiritual Guide
          </h1>

          <p className="text-xs text-[#776f64]">
            Wisdom for everyday life
          </p>
        </div>

        {/* Navigation */}
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <a
            href="#home"
            className="transition-colors hover:text-[#8b5e34]"
          >
            Home
          </a>

          <a
            href="#how-it-works"
            className="transition-colors hover:text-[#8b5e34]"
          >
            How It Works
          </a>

          <a
            href="#why-us"
            className="transition-colors hover:text-[#8b5e34]"
          >
            Why Spiritual Guide
          </a>
        </div>

        {/* Login */}
        <a
          href="/login"
          className="rounded-full border border-[#8b5e34] px-5 py-2.5 text-sm font-medium text-[#8b5e34] transition hover:bg-[#8b5e34] hover:text-white"
        >
          Login
        </a>

      </div>
    </nav>
  );
}
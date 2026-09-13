"use client";

import { useAuth } from "@/context/AuthContext";

export default function DashboardNavbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b border-[#e8e1d5] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        
        <div>
          <h1 className="text-xl font-semibold text-[#29251f]">
            Spiritual Guide
          </h1>

          <p className="text-xs text-[#776f64]">
            Your journey, your reflection
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-[#29251f]">
              {user?.name}
            </p>

            <p className="text-xs text-[#8a8176]">
              {user?.email}
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-full bg-[#29251f] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#403a32]"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}
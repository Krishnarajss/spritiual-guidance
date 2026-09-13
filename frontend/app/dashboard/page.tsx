"use client";

import { useAuth } from "@/context/AuthContext";

import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import WelcomeCard from "@/components/dashboard/WelcomeCard";
import QuickActions from "@/components/dashboard/QuickActions";
import ProgressOverview from "@/components/dashboard/ProgressOverview";

export default function DashboardPage() {
  const {
    user,
    loading,
    isAuthenticated,
  } = useAuth();

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f2]">
        <p className="text-[#756e64]">
          Loading your journey...
        </p>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f2]">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#29251f]">
            You are not logged in
          </h1>

          <a
            href="/login"
            className="mt-4 inline-block text-[#8b5e34]"
          >
            Go to Login
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f2]">
      
      <DashboardNavbar />

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">

        <WelcomeCard user={user} />

        <div className="mt-12">
          <QuickActions />
        </div>

        <div className="mt-12">
          <ProgressOverview />
        </div>

      </div>
    </main>
  );
}
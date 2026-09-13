"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";

import ProfileForm from "@/components/profile/ProfileForm";

import {
  getProfile,
  updateProfile,
  UserProfile,
} from "@/services/Profile.service";

export default function ProfilePage() {
  const { token, loading: authLoading } = useAuth();

  const [profile, setProfile] =
    useState<UserProfile | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      if (!token) return;

      try {
        const result = await getProfile(token);

        setProfile(result.profile);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Failed to load profile");
        }
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      loadProfile();
    }
  }, [token, authLoading]);

  async function handleSave(data: UserProfile) {
    if (!token) return;

    try {
      setError("");

      const result = await updateProfile(
        token,
        data
      );

      setProfile(result.profile);

      alert("Profile updated successfully!");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to update profile");
      }
    }
  }

  if (authLoading || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f2]">
        <p className="text-[#756e64]">
          Loading profile...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f2] px-6 py-10">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-[#29251f]">
            Your Profile
          </h1>

          <p className="mt-2 text-[#756e64]">
            Help Spiritual Guide understand your situation
            and provide more meaningful guidance.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="rounded-3xl border border-[#e8e1d5] bg-white p-6 shadow-sm sm:p-10">
          <ProfileForm
            profile={profile}
            onSave={handleSave}
          />
        </div>

      </div>
    </main>
  );
}
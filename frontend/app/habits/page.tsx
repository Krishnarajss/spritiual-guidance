"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";

import {
  Habit,
  getTodayHabit,
  createHabit,
  updateHabit,
} from "@/services/habit.service";

import HabitForm from "@/components/habit/habitForm";

export default function HabitsPage() {
  const { token, loading: authLoading } = useAuth();

  const [habit, setHabit] = useState<Habit | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editing, setEditing] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================
  // LOAD TODAY'S HABIT
  // =====================================

  useEffect(() => {
    async function loadTodayHabit() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const result = await getTodayHabit(token);

        setHabit(result.habit);
      } catch (error) {
        // 404 means today's habit doesn't exist yet
        setHabit(null);
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      loadTodayHabit();
    }
  }, [token, authLoading]);

  // =====================================
  // CREATE HABIT
  // =====================================

  async function handleCreateHabit(data: Habit) {
    if (!token) return;

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const result = await createHabit(token, data);

      setHabit(result.habit);

      setSuccess(
        "Today's habits saved successfully!"
      );

      // Switch from form → view
      setEditing(false);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to save habits");
      }
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // UPDATE HABIT
  // =====================================

  async function handleUpdateHabit(
    data: Partial<Habit>
  ) {
    if (!token) return;

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const result = await updateHabit(token, data);

      setHabit(result.habit);

      setSuccess(
        "Today's habits updated successfully!"
      );

      // Switch from edit → view
      setEditing(false);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to update habits");
      }
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // LOADING
  // =====================================

  if (authLoading || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f2]">
        <p className="text-[#756e64]">
          Loading today's habits...
        </p>
      </main>
    );
  }

  // =====================================
  // VIEW
  // =====================================

  return (
    <main className="min-h-screen bg-[#faf8f2] px-6 py-10">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-[#29251f]">
            Daily Habits
          </h1>

          <p className="mt-3 text-[#756e64]">
            Track your daily activities and build
            healthier patterns.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700">
            ✓ {success}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* ================================= */}
        {/* NO HABIT → CREATE */}
        {/* ================================= */}

        {!habit && !editing && (
          <div className="rounded-3xl border border-[#e8e1d5] bg-white p-8 sm:p-10">

            <HabitForm
              onCreate={handleCreateHabit}
              saving={saving}
            />

          </div>
        )}

        {/* ================================= */}
        {/* EDIT MODE */}
        {/* ================================= */}

        {habit && editing && (
          <div className="rounded-3xl border border-[#e8e1d5] bg-white p-8 sm:p-10">

            <div className="mb-8">
              <h2 className="text-2xl font-semibold text-[#29251f]">
                Edit Today's Habits
              </h2>

              <p className="mt-2 text-[#756e64]">
                Update your activities and targets.
              </p>
            </div>

            <HabitForm
              initialData={habit}
              onCreate={handleCreateHabit}
              onUpdate={handleUpdateHabit}
              saving={saving}
              editMode
            />

            <button
              type="button"
              onClick={() => setEditing(false)}
              className="mt-4 w-full rounded-xl border border-[#d8cfc0] py-3.5 text-sm font-medium text-[#403a32] transition hover:bg-[#faf8f2]"
            >
              Cancel
            </button>

          </div>
        )}

        {/* ================================= */}
        {/* VIEW MODE */}
        {/* ================================= */}

        {habit && !editing && (
          <div className="rounded-3xl border border-[#e8e1d5] bg-white p-8 sm:p-10">

            {/* Title */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-2xl font-semibold text-[#29251f]">
                  Today's Progress
                </h2>

                <p className="mt-2 text-[#756e64]">
                  Here's what you tracked today.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditing(true);
                  setSuccess("");
                  setError("");
                }}
                className="rounded-xl bg-[#8b5e34] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#704a29]"
              >
                Edit Today's Habits
              </button>

            </div>

            {/* HABIT CARDS */}

            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              {/* Study */}
              <HabitCard
                title="Study"
                value={`${habit.studyTime} hrs`}
                target={`Target: ${habit.studyTarget} hrs`}
              />

              {/* Screen */}
              <HabitCard
                title="Screen Time"
                value={`${habit.screenTime} hrs`}
                target={`Limit: ${habit.screenTimeLimit} hrs`}
              />

              {/* Reading */}
              <HabitCard
                title="Reading"
                value={`${habit.readingTime} min`}
                target={`Target: ${habit.readingTarget} min`}
              />

              {/* Exercise */}
              <HabitCard
                title="Exercise"
                value={`${habit.exerciseTime} min`}
                target={`Target: ${habit.exerciseTarget} min`}
              />

              {/* Meditation */}
              <HabitCard
                title="Meditation"
                value={`${habit.meditationTime} min`}
                target={`Target: ${habit.meditationTarget} min`}
              />

              {/* Sleep */}
              <HabitCard
                title="Sleep"
                value={`${habit.sleepHours} hrs`}
                target={`Target: ${habit.sleepTarget} hrs`}
              />

            </div>

          </div>
        )}

      </div>
    </main>
  );
}


// =====================================
// HABIT CARD
// =====================================

interface HabitCardProps {
  title: string;
  value: string;
  target: string;
}

function HabitCard({
  title,
  value,
  target,
}: HabitCardProps) {
  return (
    <div className="rounded-2xl border border-[#e8e1d5] bg-[#faf8f2] p-6">

      <h3 className="text-sm font-medium text-[#756e64]">
        {title}
      </h3>

      <p className="mt-2 text-2xl font-semibold text-[#29251f]">
        {value}
      </p>

      <p className="mt-2 text-sm text-[#8b5e34]">
        {target}
      </p>

    </div>
  );
}
"use client";

import { FormEvent, useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";

import {
  Reflection,
  getTodayReflection,
  saveReflection,
} from "@/services/reflection.service";

export default function ReflectionPage() {
  const { token, loading: authLoading } = useAuth();

  const [reflection, setReflection] =
    useState<Reflection | null>(null);

  const [completedDailyGoal, setCompletedDailyGoal] =
    useState(false);

  const [followedRoutine, setFollowedRoutine] =
    useState(false);

  const [learnedSomethingNew, setLearnedSomethingNew] =
    useState(false);

  const [mood, setMood] =
    useState<"Happy" | "Neutral" | "Sad">("Neutral");

  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // =====================================
  // LOAD TODAY'S REFLECTION
  // =====================================

  useEffect(() => {
    async function loadReflection() {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const result =
          await getTodayReflection(token);

        const data = result.reflection;

        setReflection(data);

        setCompletedDailyGoal(
          data.completedDailyGoal
        );

        setFollowedRoutine(
          data.followedRoutine
        );

        setLearnedSomethingNew(
          data.learnedSomethingNew
        );

        setMood(data.mood);

        setNotes(data.notes || "");
      } catch (error) {
        // 404 simply means today's reflection
        // hasn't been created yet.
        setReflection(null);
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      loadReflection();
    }
  }, [token, authLoading]);

  // =====================================
  // SAVE REFLECTION
  // =====================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!token) return;

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const data: Reflection = {
        completedDailyGoal,
        followedRoutine,
        learnedSomethingNew,
        mood,
        notes,
      };

      const result =
        await saveReflection(token, data);

      setReflection(result.reflection);

      setSuccess(
        "Today's reflection saved successfully!"
      );
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError(
          "Failed to save today's reflection"
        );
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
          Loading today's reflection...
        </p>
      </main>
    );
  }

  // =====================================
  // PAGE
  // =====================================

  return (
    <main className="min-h-screen bg-[#faf8f2] px-6 py-10">
      <div className="mx-auto max-w-4xl">

        {/* Header */}

        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-[#29251f]">
            Daily Reflection
          </h1>

          <p className="mt-3 text-[#756e64]">
            Take a moment to reflect on your day,
            your actions and your state of mind.
          </p>
        </div>

        {/* Success */}

        {success && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700">
            ✓ {success}
          </div>
        )}

        {/* Error */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Form */}

        <div className="rounded-3xl border border-[#e8e1d5] bg-white p-8 sm:p-10">

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* ================================= */}
            {/* DAILY GOAL */}
            {/* ================================= */}

            <div>
              <h2 className="text-xl font-semibold text-[#29251f]">
                Today's Reflection
              </h2>

              <p className="mt-2 text-sm text-[#756e64]">
                Answer honestly. There are no right
                or wrong answers.
              </p>
            </div>

            {/* Completed Goal */}

            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#e8e1d5] bg-[#faf8f2] p-5">

              <div>
                <p className="font-medium text-[#403a32]">
                  Did you complete your daily goal?
                </p>

                <p className="mt-1 text-sm text-[#756e64]">
                  Think about the main goal you set
                  for today.
                </p>
              </div>

              <input
                type="checkbox"
                checked={completedDailyGoal}
                onChange={(e) =>
                  setCompletedDailyGoal(
                    e.target.checked
                  )
                }
                className="h-5 w-5 accent-[#8b5e34]"
              />

            </label>

            {/* Followed Routine */}

            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#e8e1d5] bg-[#faf8f2] p-5">

              <div>
                <p className="font-medium text-[#403a32]">
                  Did you follow your routine?
                </p>

                <p className="mt-1 text-sm text-[#756e64]">
                  Consider how consistently you followed
                  your planned habits.
                </p>
              </div>

              <input
                type="checkbox"
                checked={followedRoutine}
                onChange={(e) =>
                  setFollowedRoutine(
                    e.target.checked
                  )
                }
                className="h-5 w-5 accent-[#8b5e34]"
              />

            </label>

            {/* Learned Something */}

            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-[#e8e1d5] bg-[#faf8f2] p-5">

              <div>
                <p className="font-medium text-[#403a32]">
                  Did you learn something new?
                </p>

                <p className="mt-1 text-sm text-[#756e64]">
                  It could be about yourself, your work,
                  or your surroundings.
                </p>
              </div>

              <input
                type="checkbox"
                checked={learnedSomethingNew}
                onChange={(e) =>
                  setLearnedSomethingNew(
                    e.target.checked
                  )
                }
                className="h-5 w-5 accent-[#8b5e34]"
              />

            </label>

            {/* ================================= */}
            {/* MOOD */}
            {/* ================================= */}

            <div>
              <label className="mb-3 block text-sm font-medium text-[#403a32]">
                How would you describe your mood?
              </label>

              <div className="grid grid-cols-3 gap-3">

                {(
                  [
                    "Happy",
                    "Neutral",
                    "Sad",
                  ] as const
                ).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setMood(option)
                    }
                    className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                      mood === option
                        ? "border-[#8b5e34] bg-[#8b5e34] text-white"
                        : "border-[#d8cfc0] bg-[#faf8f2] text-[#403a32] hover:border-[#8b5e34]"
                    }`}
                  >
                    {option}
                  </button>
                ))}

              </div>
            </div>

            {/* ================================= */}
            {/* NOTES */}
            {/* ================================= */}

            <div>
              <label
                htmlFor="notes"
                className="mb-2 block text-sm font-medium text-[#403a32]"
              >
                Your thoughts
              </label>

              <textarea
                id="notes"
                value={notes}
                maxLength={1000}
                onChange={(e) =>
                  setNotes(e.target.value)
                }
                placeholder="Write anything you'd like to remember about today..."
                rows={7}
                className="w-full resize-none rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-sm text-[#29251f] outline-none transition focus:border-[#8b5e34] focus:ring-1 focus:ring-[#8b5e34]"
              />

              <p className="mt-2 text-right text-xs text-[#756e64]">
                {notes.length}/1000
              </p>
            </div>

            {/* ================================= */}
            {/* SUBMIT */}
            {/* ================================= */}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#8b5e34] py-4 text-sm font-medium text-white transition hover:bg-[#704a29] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : reflection
                ? "Update Today's Reflection"
                : "Save Today's Reflection"}
            </button>

          </form>
        </div>
      </div>
    </main>
  );
}
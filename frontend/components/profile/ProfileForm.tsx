"use client";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import { UserProfile } from "@/services/Profile.service";

interface ProfileFormProps {
  profile: UserProfile | null;
  onSave: (data: UserProfile) => Promise<void>;
}

export default function ProfileForm({
  profile,
  onSave,
}: ProfileFormProps) {
  const [editing, setEditing] = useState(!profile);

  const [age, setAge] = useState("");
  const [workType, setWorkType] = useState("");

  const [goals, setGoals] = useState("");
  const [currentChallenges, setCurrentChallenges] =
    useState("");

  const [preferredPractices, setPreferredPractices] =
    useState("");

  const [experienceLevel, setExperienceLevel] =
    useState("");

  const [sleepTarget, setSleepTarget] =
    useState("8");

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  // Load profile into form
  useEffect(() => {
    if (!profile) {
      setEditing(true);
      return;
    }

    setAge(profile.age?.toString() || "");

    setWorkType(profile.workType || "");

    setGoals(profile.goals?.join(", ") || "");

    setCurrentChallenges(
      profile.currentChallenges?.join(", ") || ""
    );

    setPreferredPractices(
      profile.preferredPractices?.join(", ") || ""
    );

    setExperienceLevel(
      profile.experienceLevel || "Beginner"
    );

    setSleepTarget(
      profile.sleepTarget?.toString() || "8"
    );

    setEditing(false);
  }, [profile]);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const ageNumber = Number(age);
    const sleepNumber = Number(sleepTarget);

    // Age validation
    if (ageNumber < 10 || ageNumber > 100) {
      alert("Age must be between 10 and 100.");
      return;
    }

    // Work type validation
    if (!workType) {
      alert("Please select your work type.");
      return;
    }

    // Experience validation
    if (!experienceLevel) {
      alert("Please select your experience level.");
      return;
    }

    // Sleep validation
    if (sleepNumber < 5 || sleepNumber > 10) {
      alert("Sleep target must be between 5 and 10 hours.");
      return;
    }

    setSaving(true);
    setSuccess("");

    try {
      const data: UserProfile = {
        age: ageNumber,

        workType: workType as
          | "Student"
          | "Working Professional"
          | "Business"
          | "Other",

        goals: goals
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),

        currentChallenges:
          currentChallenges
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),

        preferredPractices:
          preferredPractices
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),

        experienceLevel:
          experienceLevel as
            | "Beginner"
            | "Intermediate"
            | "Advanced",

        sleepTarget: sleepNumber,
      };

      await onSave(data);

      setSuccess("Profile saved successfully!");

      // Switch to view mode
      setEditing(false);
    } catch (error) {
      console.error("Profile save error:", error);
    } finally {
      setSaving(false);
    }
  }

  // ==========================================
  // VIEW MODE
  // ==========================================

  if (!editing && profile) {
    return (
      <div className="space-y-7">

        {/* Success message */}
        {success && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700">
            ✓ {success}
          </div>
        )}

        {/* Age */}
        <div>
          <p className="text-sm font-medium text-[#756e64]">
            Age
          </p>

          <p className="mt-1 text-lg text-[#29251f]">
            {profile.age}
          </p>
        </div>

        {/* Work Type */}
        <div>
          <p className="text-sm font-medium text-[#756e64]">
            Work Type
          </p>

          <p className="mt-1 text-lg text-[#29251f]">
            {profile.workType}
          </p>
        </div>

        {/* Goals */}
        <div>
          <p className="text-sm font-medium text-[#756e64]">
            Goals
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {profile.goals?.length > 0 ? (
              profile.goals.map((goal, index) => (
                <span
                  key={index}
                  className="rounded-full bg-[#f2e9dc] px-4 py-2 text-sm text-[#704a29]"
                >
                  {goal}
                </span>
              ))
            ) : (
              <p className="text-[#8a8176]">
                No goals added
              </p>
            )}
          </div>
        </div>

        {/* Challenges */}
        <div>
          <p className="text-sm font-medium text-[#756e64]">
            Current Challenges
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {profile.currentChallenges?.length > 0 ? (
              profile.currentChallenges.map(
                (challenge, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-[#f5e8e5] px-4 py-2 text-sm text-[#8b4b3f]"
                  >
                    {challenge}
                  </span>
                )
              )
            ) : (
              <p className="text-[#8a8176]">
                No challenges added
              </p>
            )}
          </div>
        </div>

        {/* Preferred Practices */}
        <div>
          <p className="text-sm font-medium text-[#756e64]">
            Preferred Practices
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {profile.preferredPractices?.length > 0 ? (
              profile.preferredPractices.map(
                (practice, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-[#e8efe5] px-4 py-2 text-sm text-[#4d6946]"
                  >
                    {practice}
                  </span>
                )
              )
            ) : (
              <p className="text-[#8a8176]">
                No practices added
              </p>
            )}
          </div>
        </div>

        {/* Experience */}
        <div>
          <p className="text-sm font-medium text-[#756e64]">
            Experience Level
          </p>

          <p className="mt-1 text-lg text-[#29251f]">
            {profile.experienceLevel}
          </p>
        </div>

        {/* Sleep */}
        <div>
          <p className="text-sm font-medium text-[#756e64]">
            Sleep Target
          </p>

          <p className="mt-1 text-lg text-[#29251f]">
            {profile.sleepTarget} hours
          </p>
        </div>

        {/* Edit button */}
        <button
          type="button"
          onClick={() => {
            setSuccess("");
            setEditing(true);
          }}
          className="w-full rounded-xl bg-[#8b5e34] py-3.5 font-medium text-white transition hover:bg-[#704a29]"
        >
          Edit Profile
        </button>
      </div>
    );
  }

  // ==========================================
  // EDIT MODE
  // ==========================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >

      {/* Age */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#403a32]">
          Age
        </label>

        <input
          type="number"
          min="10"
          max="100"
          value={age}
          onChange={(e) =>
            setAge(e.target.value)
          }
          placeholder="Enter your age"
          required
          className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-[#29251f] placeholder:text-[#9a9185] outline-none focus:border-[#8b5e34]"
        />
      </div>

      {/* Work Type */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#403a32]">
          Work Type
        </label>

        <select
          value={workType}
          onChange={(e) =>
            setWorkType(e.target.value)
          }
          required
          className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-[#29251f] outline-none focus:border-[#8b5e34]"
        >
          <option value="">
            Select work type
          </option>

          <option value="Student">
            Student
          </option>

          <option value="Working Professional">
            Working Professional
          </option>

          <option value="Business">
            Business
          </option>

          <option value="Other">
            Other
          </option>
        </select>
      </div>

      {/* Goals */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#403a32]">
          Goals
        </label>

        <input
          type="text"
          value={goals}
          onChange={(e) =>
            setGoals(e.target.value)
          }
          placeholder="Focus, discipline, peace..."
          className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-[#29251f] placeholder:text-[#9a9185] outline-none focus:border-[#8b5e34]"
        />

        <p className="mt-1 text-xs text-[#8a8176]">
          Separate multiple goals with commas.
        </p>
      </div>

      {/* Challenges */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#403a32]">
          Current Challenges
        </label>

        <input
          type="text"
          value={currentChallenges}
          onChange={(e) =>
            setCurrentChallenges(
              e.target.value
            )
          }
          placeholder="Stress, procrastination, anger..."
          className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-[#29251f] placeholder:text-[#9a9185] outline-none focus:border-[#8b5e34]"
        />

        <p className="mt-1 text-xs text-[#8a8176]">
          Separate multiple challenges with commas.
        </p>
      </div>

      {/* Preferred Practices */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#403a32]">
          Preferred Practices
        </label>

        <input
          type="text"
          value={preferredPractices}
          onChange={(e) =>
            setPreferredPractices(
              e.target.value
            )
          }
          placeholder="Meditation, Japa, Reading..."
          className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-[#29251f] placeholder:text-[#9a9185] outline-none focus:border-[#8b5e34]"
        />

        <p className="mt-1 text-xs text-[#8a8176]">
          Separate multiple practices with commas.
        </p>
      </div>

      {/* Experience Level */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#403a32]">
          Experience Level
        </label>

        <select
          value={experienceLevel}
          onChange={(e) =>
            setExperienceLevel(
              e.target.value
            )
          }
          required
          className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-[#29251f] outline-none focus:border-[#8b5e34]"
        >
          <option value="">
            Select experience level
          </option>

          <option value="Beginner">
            Beginner
          </option>

          <option value="Intermediate">
            Intermediate
          </option>

          <option value="Advanced">
            Advanced
          </option>
        </select>
      </div>

      {/* Sleep Target */}
      <div>
        <label className="mb-2 block text-sm font-medium text-[#403a32]">
          Sleep Target (hours)
        </label>

        <input
          type="number"
          min="5"
          max="10"
          step="0.5"
          value={sleepTarget}
          onChange={(e) =>
            setSleepTarget(e.target.value)
          }
          required
          className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-[#29251f] placeholder:text-[#9a9185] outline-none focus:border-[#8b5e34]"
        />

        <p className="mt-1 text-xs text-[#8a8176]">
          Choose between 5 and 10 hours.
        </p>
      </div>

      {/* Save */}
      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-[#8b5e34] py-3.5 font-medium text-white transition hover:bg-[#704a29] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving
          ? "Saving..."
          : "Save Profile"}
      </button>
    </form>
  );
}
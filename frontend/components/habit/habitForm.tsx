"use client";

import { FormEvent, useState } from "react";
import { Habit } from "@/services/habit.service";

interface HabitFormProps {
  onCreate: (data: Habit) => Promise<void>;

  onUpdate?: (data: Partial<Habit>) => Promise<void>;

  saving: boolean;

  initialData?: Habit;

  editMode?: boolean;
}
export default function habitForm({
    onCreate,
    onUpdate,
    saving,
    initialData,
    editMode = false,
}: HabitFormProps) {
    // Actual values
    const [studyTime, setStudyTime] = useState("0");
    const [screenTime, setScreenTime] = useState("0");
    const [readingTime, setReadingTime] = useState("0");
    const [exerciseTime, setExerciseTime] = useState("0");
    const [meditationTime, setMeditationTime] = useState("0");
    const [sleepHours, setSleepHours] = useState("0");

    // Targets
    const [studyTarget, setStudyTarget] = useState("6");
    const [screenTimeLimit, setScreenTimeLimit] =
        useState("3");
    const [readingTarget, setReadingTarget] =
        useState("30");
    const [exerciseTarget, setExerciseTarget] =
        useState("30");
    const [meditationTarget, setMeditationTarget] =
        useState("15");
    const [sleepTarget, setSleepTarget] =
        useState("8");

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        const data: Habit = {
            studyTime: Number(studyTime),
            screenTime: Number(screenTime),
            readingTime: Number(readingTime),
            exerciseTime: Number(exerciseTime),
            meditationTime: Number(meditationTime),
            sleepHours: Number(sleepHours),

            studyTarget: Number(studyTarget),
            screenTimeLimit: Number(screenTimeLimit),
            readingTarget: Number(readingTarget),
            exerciseTarget: Number(exerciseTarget),
            meditationTarget: Number(meditationTarget),
            sleepTarget: Number(sleepTarget),
        };

        if (editMode && onUpdate) {
            await onUpdate(data);
        } else {
            await onCreate(data);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-8"
        >
            {/* ========================= */}
            {/* ACTUAL DAILY VALUES */}
            {/* ========================= */}

            <div>
                <h2 className="text-2xl font-semibold text-[#29251f]">
                    Today's Activities
                </h2>

                <p className="mt-2 text-sm text-[#756e64]">
                    Enter what you actually did today.
                </p>
            </div>

            {/* Study */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Study Time (hours)
                </label>

                <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={studyTime}
                    onChange={(e) =>
                        setStudyTime(e.target.value)
                    }
                    className="habit-input"
                    placeholder="0"
                />
            </div>

            {/* Screen */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Screen Time (hours)
                </label>

                <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={screenTime}
                    onChange={(e) =>
                        setScreenTime(e.target.value)
                    }
                    className="habit-input"
                    placeholder="0"
                />
            </div>

            {/* Reading */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Reading Time (minutes)
                </label>

                <input
                    type="number"
                    min="0"
                    value={readingTime}
                    onChange={(e) =>
                        setReadingTime(e.target.value)
                    }
                    className="habit-input"
                    placeholder="0"
                />
            </div>

            {/* Exercise */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Exercise Time (minutes)
                </label>

                <input
                    type="number"
                    min="0"
                    value={exerciseTime}
                    onChange={(e) =>
                        setExerciseTime(e.target.value)
                    }
                    className="habit-input"
                    placeholder="0"
                />
            </div>

            {/* Meditation */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Meditation Time (minutes)
                </label>

                <input
                    type="number"
                    min="0"
                    value={meditationTime}
                    onChange={(e) =>
                        setMeditationTime(e.target.value)
                    }
                    className="habit-input"
                    placeholder="0"
                />
            </div>

            {/* Sleep */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Sleep Hours
                </label>

                <input
                    type="number"
                    min="0"
                    max="24"
                    step="0.5"
                    value={sleepHours}
                    onChange={(e) =>
                        setSleepHours(e.target.value)
                    }
                    className="habit-input"
                    placeholder="0"
                />
            </div>

            {/* ========================= */}
            {/* DAILY TARGETS */}
            {/* ========================= */}

            <div className="border-t border-[#e8e1d5] pt-8">
                <h2 className="text-2xl font-semibold text-[#29251f]">
                    Daily Targets
                </h2>

                <p className="mt-2 text-sm text-[#756e64]">
                    Set the targets you want to achieve.
                </p>
            </div>

            {/* Study Target */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Study Target (hours)
                </label>

                <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={studyTarget}
                    onChange={(e) =>
                        setStudyTarget(e.target.value)
                    }
                    className="habit-input"
                />
            </div>

            {/* Screen Limit */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Screen Time Limit (hours)
                </label>

                <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={screenTimeLimit}
                    onChange={(e) =>
                        setScreenTimeLimit(e.target.value)
                    }
                    className="habit-input"
                />
            </div>

            {/* Reading Target */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Reading Target (minutes)
                </label>

                <input
                    type="number"
                    min="0"
                    value={readingTarget}
                    onChange={(e) =>
                        setReadingTarget(e.target.value)
                    }
                    className="habit-input"
                />
            </div>

            {/* Exercise Target */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Exercise Target (minutes)
                </label>

                <input
                    type="number"
                    min="0"
                    value={exerciseTarget}
                    onChange={(e) =>
                        setExerciseTarget(e.target.value)
                    }
                    className="habit-input"
                />
            </div>

            {/* Meditation Target */}
            <div>
                <label className="mb-2 block text-sm font-medium text-[#403a32]">
                    Meditation Target (minutes)
                </label>

                <input
                    type="number"
                    min="0"
                    value={meditationTarget}
                    onChange={(e) =>
                        setMeditationTarget(e.target.value)
                    }
                    className="habit-input"
                />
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
                    className="habit-input"
                />
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={saving}
                className="w-full rounded-xl bg-[#8b5e34] py-4 text-sm font-medium text-white transition hover:bg-[#704a29] disabled:cursor-not-allowed disabled:opacity-60"
            >
                {saving
                    ? "Saving today's habits..."
                    : "Save Today's Habits"}
            </button>
        </form>
    );
}
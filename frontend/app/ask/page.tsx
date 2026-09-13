"use client";

import {
  FormEvent,
  useState,
} from "react";

import { useAuth } from "@/context/AuthContext";

import { askQuestion } from "@/services/ai.service";

export default function AskPage() {
  const { token, loading: authLoading } =
    useAuth();

  const [question, setQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!token) {
      setError(
        "Please login to ask a question."
      );
      return;
    }

    if (!question.trim()) {
      setError(
        "Please enter a question."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnswer("");

      const result = await askQuestion(
        token,
        question.trim()
      );
      console.log("AI RESULT:", result);
      setAnswer(result.data.answer);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError(
          "Failed to get an answer."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f2]">
        <p className="text-[#756e64]">
          Loading...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f2] px-6 py-10">

      <div className="mx-auto max-w-4xl">

        {/* Header */}

        <div className="mb-10 text-center">

          <h1 className="text-4xl font-semibold text-[#29251f]">
            Ask Your Spiritual Guide
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[#756e64]">
            Share what's on your mind and receive
            guidance based on your situation.
          </p>

        </div>

        {/* Question */}

        <div className="rounded-3xl border border-[#e8e1d5] bg-white p-8 shadow-sm sm:p-10">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div>

              <label
                htmlFor="question"
                className="mb-3 block text-sm font-medium text-[#403a32]"
              >
                What is troubling you?
              </label>

              <textarea
                id="question"
                value={question}
                onChange={(event) =>
                  setQuestion(
                    event.target.value
                  )
                }
                placeholder="For example: I am struggling to stay focused on my studies..."
                rows={7}
                className="w-full resize-none rounded-2xl border border-[#d8cfc0] bg-[#faf8f2] px-5 py-4 text-[#29251f] outline-none transition placeholder:text-[#9a9185] focus:border-[#8b5e34] focus:ring-1 focus:ring-[#8b5e34]"
              />

            </div>

            {/* Error */}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#8b5e34] py-4 text-sm font-medium text-white transition hover:bg-[#704a29] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Seeking guidance..."
                : "Get Guidance"}
            </button>

          </form>

        </div>

        {/* Answer */}

        {answer && (
          <div className="mt-8 rounded-3xl border border-[#e8e1d5] bg-white p-8 shadow-sm sm:p-10">

            <div className="mb-5">

              <h2 className="text-2xl font-semibold text-[#29251f]">
                Your Guidance
              </h2>

              <p className="mt-2 text-sm text-[#756e64]">
                A reflection based on your question
                and personal context.
              </p>

            </div>

            <div className="rounded-2xl bg-[#faf8f2] p-6">

              <p className="whitespace-pre-wrap text-[15px] leading-8 text-[#403a32]">
                {answer}
              </p>

            </div>

          </div>
        )}

      </div>

    </main>
  );
}
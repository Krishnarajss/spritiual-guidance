"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/auth.service";

import { useAuth } from "@/context/AuthContext";


export default function LoginPage() {


  const router = useRouter();

  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await loginUser({
        email,
        password,
      });

      login(
        result.token,
        result.user
      );

      router.push("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Login failed");
      }
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="min-h-screen bg-[#faf8f2] px-6 py-12">
      <div className="mx-auto flex min-h-[80vh] max-w-md items-center justify-center">
        <div className="w-full rounded-3xl border border-[#e8e1d5] bg-white p-8 shadow-sm sm:p-10">

          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-semibold text-[#29251f]">
              Welcome back
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#756e64]">
              Continue your journey toward greater clarity.
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 space-y-5" onSubmit={handleLogin}>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#403a32]"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-sm text-[#29251f] placeholder:text-[#9a9185] outline-none transition focus:border-[#8b5e34] focus:ring-1 focus:ring-[#8b5e34]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#403a32]"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#d8cfc0] bg-[#faf8f2] px-4 py-3 text-sm text-[#29251f] placeholder:text-[#9a9185] outline-none transition focus:border-[#8b5e34] focus:ring-1 focus:ring-[#8b5e34]"
              />
            </div>

            {/* Login button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#8b5e34] py-3.5 text-sm font-medium text-white transition hover:bg-[#704a29]"
            >
              Login
            </button>

          </form>

          {/* Register */}
          <p className="mt-7 text-center text-sm text-[#756e64]">
            Don't have an account?{" "}
            <a
              href="/register"
              className="font-medium text-[#8b5e34] hover:underline"
            >
              Create one
            </a>
          </p>

        </div>
      </div>
    </main>
  );
}
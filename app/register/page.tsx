"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");

  return (
    <div className="max-w-md mx-auto mt-20">

      <h1 className="text-3xl font-bold mb-6">
        Register
      </h1>

      <input
        placeholder="Name"
        className="border p-3 w-full mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        className="border p-3 w-full mb-4"
      />

      <input
        placeholder="Password"
        type="password"
        className="border p-3 w-full mb-4"
      />

      <button
        className="bg-black text-white p-3 w-full"
      >
        Register
      </button>

    </div>
  );
}
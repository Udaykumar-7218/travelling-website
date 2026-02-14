"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem(
      "travelUser",
      JSON.stringify({ email, password })
    );

    router.push("/login");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/goa.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* DIFFERENT FRAME */}
      <div className="relative z-10 w-full max-w-md p-10 rounded-3xl bg-gradient-to-br from-green-600/30 via-black/40 to-blue-600/30 backdrop-blur-xl border border-green-400/40 shadow-[0_0_40px_rgba(34,197,94,0.4)] transition duration-500 hover:scale-105">

        <h1 className="text-4xl font-bold text-center mb-8 text-white">
          Create Account 🚀
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-black/40 text-white outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 rounded-lg bg-black/40 text-white outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-green-600 py-3 rounded-xl hover:bg-green-700 transition"
        >
          login
        </button>

        <p className="text-center text-gray-300 mt-6 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

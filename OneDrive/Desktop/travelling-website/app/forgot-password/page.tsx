"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const router = useRouter();

  const handleReset = () => {
    const savedUser = JSON.parse(
      localStorage.getItem("travelUser") || "{}"
    );

    if (email !== savedUser.email) {
      alert("Email not found");
      return;
    }

    const updatedUser = {
      ...savedUser,
      password: newPassword,
    };

    localStorage.setItem("travelUser", JSON.stringify(updatedUser));

    alert("Password updated successfully!");
    router.push("/login");
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-zinc-900 p-8 rounded-xl w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Reset Password
        </h1>

        <input
          type="email"
          placeholder="Enter your registered email"
          className="w-full p-3 mb-4 rounded bg-zinc-800"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter new password"
          className="w-full p-3 mb-6 rounded bg-zinc-800"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button
          onClick={handleReset}
          className="w-full bg-blue-600 p-3 rounded hover:bg-blue-700"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}

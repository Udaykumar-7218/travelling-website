import Link from "next/link";

export default function AuthPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/goa.jpg')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md p-10 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl transition duration-500 hover:scale-105">

        <h1 className="text-4xl font-bold text-center mb-4 text-white">
          Welcome to Travel India 🇮🇳
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Join our travel community and explore India like never before.
        </p>

        <div className="space-y-4">
          <Link
            href="/login"
            className="block w-full text-center bg-blue-600 py-3 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="block w-full text-center bg-green-600 py-3 rounded-xl hover:bg-green-700 transition duration-300 font-semibold"
          >
            Create Account
          </Link>
        </div>

      </div>
    </div>
  );
}

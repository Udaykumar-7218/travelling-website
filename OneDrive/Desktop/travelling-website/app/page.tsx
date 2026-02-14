import Link from "next/link";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section
        className="relative h-[90vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/goa.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Incredible India 🇮🇳
          </h1>

          <p className="text-gray-300 mb-8 text-lg">
            Explore breathtaking destinations and unforgettable journeys across India.
          </p>

          {/* ONLY JOIN BUTTON */}
          <Link
            href="/auth"
            className="bg-green-600 px-6 py-3 rounded-lg hover:bg-green-700 hover:scale-105 transition duration-300"
          >
            Join Us
          </Link>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">
          Why Travel With Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-zinc-900 p-8 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">🌍 All States Covered</h3>
            <p className="text-gray-400">
              Explore famous places across every Indian state.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">📍 Detailed Guides</h3>
            <p className="text-gray-400">
              Get travel tips, best times to visit and more.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">⭐ Trusted Experience</h3>
            <p className="text-gray-400">
              Built for explorers who love discovering new places.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}

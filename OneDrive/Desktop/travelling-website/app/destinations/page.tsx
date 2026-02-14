import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10">
      {/* HERO SECTION */}
      <section className="mb-14">
        <h1 className="text-5xl font-bold">
          Explore India 🌍
        </h1>

        <p className="mt-4 text-lg text-gray-400 max-w-2xl">
          Discover beautiful destinations, travel tips, and unforgettable journeys
          across India.
        </p>

        <Link
          href="/destinations"
          className="inline-block mt-6 px-6 py-3 bg-blue-600
                     rounded-lg hover:bg-blue-700 transition"
        >
          Explore Destinations →
        </Link>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section>
        <h2 className="text-3xl font-semibold mb-6">
          Featured Destinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* GOA */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden shadow
                          transform transition duration-300
                          hover:scale-105 hover:shadow-2xl">
            <Image
              src="/images/goa.jpg"
              alt="Goa"
              width={400}
              height={250}
              className="object-cover transition duration-300 hover:scale-110"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold">Goa</h3>
              <p className="text-gray-400 text-sm">
                Beaches, nightlife, and sunsets
              </p>
            </div>
          </div>

          {/* MANALI */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden shadow
                          transform transition duration-300
                          hover:scale-105 hover:shadow-2xl">
            <Image
              src="/images/manali.jpg"
              alt="Manali"
              width={400}
              height={250}
              className="object-cover transition duration-300 hover:scale-110"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold">Manali</h3>
              <p className="text-gray-400 text-sm">
                Snow, mountains, and adventure
              </p>
            </div>
          </div>

          {/* JAIPUR */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden shadow
                          transform transition duration-300
                          hover:scale-105 hover:shadow-2xl">
            <Image
              src="/images/jaipur.jpg"
              alt="Jaipur"
              width={400}
              height={250}
              className="object-cover transition duration-300 hover:scale-110"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold">Jaipur</h3>
              <p className="text-gray-400 text-sm">
                Palaces and royal heritage
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

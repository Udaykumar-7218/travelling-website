import Image from "next/image";

const destinations: any = {
  goa: {
    name: "Goa",
    image: "/images/goa.jpg",
    description:
      "Goa is famous for its beaches, nightlife, water sports, and vibrant culture.",
  },
  manali: {
    name: "Manali",
    image: "/images/manali.jpg",
    description:
      "Manali is a mountain destination known for snow, adventure sports, and scenic views.",
  },
  jaipur: {
    name: "Jaipur",
    image: "/images/jaipur.jpg",
    description:
      "Jaipur is the Pink City, famous for forts, palaces, and royal heritage.",
  },
};

export default function DestinationDetail({ params }: any) {
  const destination = destinations[params.slug];

  if (!destination) {
    return <h1 className="p-10 text-xl">Destination not found</h1>;
  }

  return (
    <main className="p-10 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">
        {destination.name}
      </h1>

      <Image
        src={destination.image}
        alt={destination.name}
        width={800}
        height={400}
        className="rounded-lg mb-6"
      />

      <p className="text-gray-400 text-lg">
        {destination.description}
      </p>
    </main>
  );
}

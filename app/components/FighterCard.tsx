"use client";
import Link from "next/link";

export default function FighterCard({
  name,
  record,
  weightClass,
  image,
  slug,
}: {
  name: string;
  record: string;
  weightClass: string;
  image: string;
  slug: string;
}) {
  return (
    <Link href={`/fighters/${slug}`} className="block">
      <div className="bg-gray-800 rounded-xl p-4 w-full sm:w-64 hover:shadow-2xl transition-shadow">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover rounded"
        />
        <h3 className="text-xl font-bold mt-4 text-white">{name}</h3>
        <p className="text-gray-300">{record}</p>
        <p className="text-sm text-gray-400">{weightClass}</p>
      </div>
    </Link>
  );
}

import { fighters } from "@/app/fighters";
import { notFound } from "next/navigation";

export default function FighterProfile({ params }: { params: { slug: string } }) {
  const fighter = fighters.find(f => f.slug === params.slug);

  if (!fighter) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{fighter.name}</h1>
        <img src={fighter.image} alt={fighter.name} className="rounded mb-4 w-full h-64 object-cover" />
        <p><strong>Record:</strong> {fighter.record}</p>
        <p><strong>Weight Class:</strong> {fighter.weightClass}</p>
        <p><strong>Age:</strong> {fighter.age}</p>
        <p><strong>Height:</strong> {fighter.height}</p>
        <p><strong>Reach:</strong> {fighter.reach}</p>
        <p><strong>Style:</strong> {fighter.style}</p>
        <p><strong>Country:</strong> {fighter.country}</p>
        <p><strong>Camp:</strong> {fighter.camp}</p>
        <p className="mt-4">{fighter.bio}</p>
        <div className="mt-4">
          <strong>Win Methods:</strong>
          <ul className="list-disc ml-6">
            <li>KO: {fighter.winMethods.ko}</li>
            <li>Sub: {fighter.winMethods.sub}</li>
            <li>Dec: {fighter.winMethods.dec}</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

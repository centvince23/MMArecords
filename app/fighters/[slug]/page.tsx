'use client';


import { useParams } from 'next/navigation';
import { fighters } from '../../fighters'; // go up one level from /[slug]

export default function FighterProfilePage() {
  const { slug } = useParams();
  const fighter = fighters.find(f => f.slug === slug);

  if (!fighter) {
    return <main className="text-white p-10">Fighter not found</main>;
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
  <div className="max-w-2xl mx-auto text-center">
    <img
      src={fighter.image}
      alt={fighter.name}
      className="w-64 h-64 object-cover rounded-full mx-auto mb-6"
    />
    <h1 className="text-4xl font-bold mb-2">{fighter.name}</h1>
    <p className="text-xl mb-1">Record: {fighter.record}</p>
    <p className="text-lg text-gray-400 mb-2">{fighter.weightClass}</p>
    <p><strong>Country:</strong> {fighter.country}</p>
<p><strong>Camp:</strong> {fighter.camp}</p>

<div className="mt-4">
  <strong>Win Methods:</strong>
  <ul className="list-disc list-inside ml-4">
    <li>KO/TKO: {fighter.winMethods.ko}</li>
    <li>Submission: {fighter.winMethods.sub}</li>
    <li>Decision: {fighter.winMethods.dec}</li>
  </ul>
</div>

    
    <div className="text-left mt-6 space-y-2">
      <p><strong>Age:</strong> {fighter.age}</p>
      <p><strong>Height:</strong> {fighter.height}</p>
      <p><strong>Reach:</strong> {fighter.reach}</p>
      <p><strong>Fighting Style:</strong> {fighter.style}</p>
      <p><strong>Bio:</strong> {fighter.bio}</p>
    </div>
  </div>
</main>
  );
}

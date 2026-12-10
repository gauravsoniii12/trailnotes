import { getTrail, trails } from "@/lib/trails";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";

// TODO (Task 1): export generateStaticParams that returns one { slug } for every trail.
// TODO (Task 1): if getTrail(params.slug) finds nothing, call notFound().
// TODO (Task 3b): load components/MapBox.tsx with next/dynamic (ssr: false, loading shows "Loading map...").
// TODO (Task 4a): export generateMetadata that returns a title and an openGraph block, both using the trail name.
export async function generateStaticParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}
export default function TrailPage({ params }: { params: { slug: string } }) {
  const trail = getTrail(params.slug);
  if (!trail) {
    notFound();
  }
  return (
    <div>
      <h1>{trail?.name}</h1>
      <p className="meta">{trail?.region} · {trail?.difficulty} · {trail?.lengthKm} km</p>
      <p>{trail?.summary}</p>
    </div>
  );
}
const MapBox = dynamic(() => import("@/components/MapBox"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});


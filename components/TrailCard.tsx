import Link from "next/link";
import { Trail } from "@/lib/trails";
import Image from "next/image";

export default function TrailCard({ trail }: { trail: Trail }) {
  return (
    <div className="card">
      <div className="photo">
        {/* TODO (Task 3a): replace this <img> with the Image component from next/image. Use fill and sizes "(max-width: 600px) 100vw, 33vw". */}
        <Image src={trail.photo} alt={trail.name} fill sizes="(max-width: 600px) 100vw, 33vw" />
      </div>
      <div className="card-body">
        <h3>{trail.name}</h3>
        <p className="meta">{trail.region} · {trail.difficulty} · {trail.lengthKm} km</p>
        <p><Link href={"/trails/" + trail.slug}>View trail</Link></p>
      </div>
    </div>
  );
}

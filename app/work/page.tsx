import type { Metadata } from "next";
import Link from "next/link";
import { WorkImage } from "@/components/WorkImage";
import { works } from "@/lib/works";

export const metadata: Metadata = { title: "Obra" };

export default function WorkIndex() {
  return (
    <main className="page">
      <h1 className="sr-only">Obra</h1>
      <ul className="grid">
        {works.map((w) => (
          <li key={w.slug}>
            <Link href={`/work/${w.slug}`} className="grid-item">
              <WorkImage work={w} thumb className="grid-image" />
              <span className="caption">
                <em>{w.title}</em>, {w.year}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

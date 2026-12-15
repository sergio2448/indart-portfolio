import type { Metadata } from "next";
import Link from "next/link";
import { Placeholder } from "@/components/Placeholder";
import { works } from "@/lib/works";

export const metadata: Metadata = { title: "Work" };

export default function WorkIndex() {
  return (
    <main className="page">
      <h1 className="sr-only">Work</h1>
      <ul className="grid">
        {works.map((w) => (
          <li key={w.slug}>
            <Link href={`/work/${w.slug}`} className="grid-item">
              <Placeholder work={w} className="grid-image" />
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

import Link from "next/link";
import { Placeholder } from "@/components/Placeholder";
import { featuredWork } from "@/lib/works";

export default function Home() {
  const w = featuredWork;
  return (
    <main className="hero">
      <Link href={`/work/${w.slug}`} className="hero-link" aria-label={`View ${w.title}`}>
        <Placeholder work={w} cover className="hero-image" />
      </Link>
      <p className="hero-caption">
        <Link href={`/work/${w.slug}`}>
          <em>{w.title}</em>, {w.year}
        </Link>
      </p>
    </main>
  );
}

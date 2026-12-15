import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Placeholder } from "@/components/Placeholder";
import { getWork, works } from "@/lib/works";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getWork(slug)?.title };
}

export default async function WorkDetail({ params }: Props) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const i = works.indexOf(work);
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];

  return (
    <main className="page detail">
      <figure className="detail-figure">
        <Placeholder work={work} className="detail-image" />
        <figcaption className="detail-caption">
          <h1>
            <em>{work.title}</em>, {work.year}
          </h1>
          <p>{work.medium}</p>
          <p>{work.dimensions}</p>
          <p>
            <Link href="/contact" className="link">
              Enquire about this work
            </Link>
          </p>
        </figcaption>
      </figure>
      <nav className="pager" aria-label="Works">
        <Link href={`/work/${prev.slug}`}>← Previous</Link>
        <Link href="/work">All works</Link>
        <Link href={`/work/${next.slug}`}>Next →</Link>
      </nav>
    </main>
  );
}

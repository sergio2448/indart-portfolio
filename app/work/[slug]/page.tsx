import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CuratorialQuote } from "@/components/CuratorialQuote";
import { WorkImage } from "@/components/WorkImage";
import { curatorial } from "@/lib/site";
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
        <WorkImage work={work} eager className="detail-image" />
        <figcaption className="detail-caption">
          <h1>
            <em>{work.title}</em>, {work.year}
          </h1>
          <p>{work.category}</p>
          <p>{work.medium}</p>
          <p>{work.dimensions}</p>
          <p>
            <Link href="/contact" className="link">
              Consultar por esta obra
            </Link>
          </p>
        </figcaption>
      </figure>
      {curatorial.workSlugs.includes(work.slug) && <CuratorialQuote className="detail-quote" />}
      <nav className="pager" aria-label="Obras">
        <Link href={`/work/${prev.slug}`}>← Anterior</Link>
        <Link href="/work">Todas las obras</Link>
        <Link href={`/work/${next.slug}`}>Siguiente →</Link>
      </nav>
    </main>
  );
}

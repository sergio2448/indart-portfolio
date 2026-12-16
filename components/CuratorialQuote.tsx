import { curatorial } from "@/lib/site";

export function CuratorialQuote({ className }: { className?: string }) {
  const c = curatorial;
  return (
    <figure className={`quote ${className ?? ""}`}>
      <blockquote>«{c.quote}».</blockquote>
      <figcaption>
        <span className="quote-author">
          {c.author} · {c.role} · {c.year}
        </span>
        <span className="quote-note">{c.note}</span>
      </figcaption>
    </figure>
  );
}

import type { Metadata } from "next";
import { EmailLink } from "@/components/EmailLink";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contacto" };

export default function Contact() {
  return (
    <main className="page text">
      <h1>Contacto</h1>
      <p className="lead">
        <EmailLink className="link" />
      </p>
      <dl className="contact">
        <dt>Artista</dt>
        <dd>
          {site.artistName}. {site.role}
        </dd>
        <dt>Ubicación</dt>
        <dd>{site.location}</dd>
      </dl>
    </main>
  );
}

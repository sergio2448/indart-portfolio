import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main className="page text">
      <h1>Contact</h1>
      <p className="lead">
        <a className="link" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </p>
      <dl className="contact">
        <dt>Studio</dt>
        <dd>{site.studio}</dd>
        <dt>Instagram</dt>
        <dd>{site.instagram}</dd>
        <dt>Representation</dt>
        <dd>Gallery Name, City [placeholder]</dd>
      </dl>
      <p className="note">All contact details on this page are placeholders.</p>
    </main>
  );
}

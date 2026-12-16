import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.artistName, template: `%s — ${site.artistName}` },
  description: `${site.artistName}. ${site.role}. ${site.disciplines}. Cuerpo femenino, autonomía y simbolismo.`,
  // Still hidden from search engines: remove this line when the site is ready to go public.
  // noai/noimageai: non-standard but widely recognised request not to use the pages or images for AI training.
  robots: "noindex, nofollow, noai, noimageai",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Nav />
        {children}
        <footer className="footer">© {site.artistName}. Todos los derechos reservados.</footer>
      </body>
    </html>
  );
}

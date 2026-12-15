import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: site.artistName, template: `%s — ${site.artistName}` },
  description: "Prototype portfolio site. All content is placeholder.",
  // Placeholder content: keep search engines out until the real content is in.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}

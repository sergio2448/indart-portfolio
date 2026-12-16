"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/**
 * The address is assembled in the browser so it never appears as a whole in
 * the served HTML, which is what most address-harvesting bots read.
 */
export function EmailLink({ className }: { className?: string }) {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => setEmail(site.emailParts.join("@")), []);

  if (!email) {
    return (
      <noscript>
        {site.emailParts[0]} (arroba) {site.emailParts[1]}
      </noscript>
    );
  }
  return (
    <a className={className} href={`mailto:${email}`}>
      {email}
    </a>
  );
}

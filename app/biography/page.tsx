import type { Metadata } from "next";

export const metadata: Metadata = { title: "Biography" };

const filler =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum.";

export default function Biography() {
  return (
    <main className="page text">
      <section>
        <h1>Statement</h1>
        <p className="lead">[Placeholder text] {filler}</p>
        <p>[Placeholder text] {filler}</p>
      </section>
      <section>
        <h2>Biography</h2>
        <p>[Placeholder text] {filler}</p>
        <p>[Placeholder text] {filler}</p>
      </section>
      <section>
        <h2>Selected exhibitions</h2>
        <ul className="cv">
          {[1, 2, 3, 4].map((n) => (
            <li key={n}>
              <span>0000</span>
              <span>
                <em>Exhibition Title {n}</em>, Venue, City [placeholder]
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

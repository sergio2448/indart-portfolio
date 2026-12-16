# indart-portfolio

Portfolio site for the visual artist and illustrator Astrid Inda.

```
npm install && npm run dev
```

Content lives in `lib/works.ts`, `lib/site.ts` and `app/biography/page.tsx`; it comes from the artist's 2026 CV and dossier. Pushing to `main` deploys to GitHub Pages.

## Artwork images

The images are **not in the repository yet**: `public/works/` is git-ignored until the artist approves publishing them. While a file is missing, the site shows an "imagen pendiente" block in its place.

To publish them, remove the `public/works/` line from `.gitignore` and commit:

- `public/works/<slug>.jpg`: 1600 px on the long edge, no larger, so the web copy is poor print material.
- `public/works/thumb/<slug>.jpg`: 900 px, used by the grid.
- Each file carries EXIF `Artist` and `Copyright` tags naming the artist.

## Protections

- The email address is assembled in the browser (`components/EmailLink.tsx`) so harvesting bots do not find it in the HTML.
- `public/robots.txt` and a `noai, noimageai` meta tag ask AI crawlers to stay out. This is a request, not an enforcement.
- The footer carries the copyright notice.

# matheus-oliveira-site

Personal site and résumé of Matheus de Paulo Oliveira. Next.js (App Router) + TypeScript, static pages, deployed on Vercel.

## Editing content

All text lives in `src/content/`, separate from the components:

| File | What it holds |
|---|---|
| `src/content/en.ts` | English page (`/en`) |
| `src/content/pt.ts` | Portuguese page (`/pt`) |
| `src/content/site.ts` | Shared data: email, LinkedIn, GitHub, site URL, résumé file names |
| `src/content/types.ts` | The shape both language files must follow |

Diagram labels are in each project's `diagram.labels`. The drawing itself is in `src/components/Diagram.tsx` (a wide layout and a stacked one for phones).

## Résumé PDFs

Put `cv-en.pdf` and `cv-pt.pdf` in `public/`. The "Résumé (PDF)" link appears on the next build only when the file for that language exists.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

`/` redirects to `/en`. Old URLs (`/about`, `/contact`, `/projects/*`) redirect to the matching section.

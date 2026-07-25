# João Pedro Braz — portfolio

Next.js 16 · React 19 · Tailwind 4 · Motion. Static export, so it deploys to
Vercel, Netlify, GitHub Pages or any plain web host.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npx serve out    # preview the built site
```

Single light theme, one narrow column, compact sections. The whole page is about
5,200px tall at desktop width — deliberately short, so it reads in one scroll.

## Where the content lives

**Every word on the site comes from `src/data/`.** Components read that data and
never hard-code copy — edit the data files, not the JSX.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, role, location, bio, and the platform links (GitHub, LinkedIn, email, CV) |
| `clients.ts` | Internships (`kind: "role"`) and freelance work (`kind: "paid"`) |
| `moments.ts` | Proudest moments — the `why` is the part people remember |
| `projects.ts` | Selected work, with an optional `impact` line |
| `stack.ts` | Tech, grouped by category. `core: true` highlights it |
| `timeline.ts` | Education and experience |

Each file keeps a comment on how many entries the layout is designed for. Adding
a couple more is fine; doubling a list is what made the first version too long.

## Before this goes public

`clients.ts` and `projects.ts` have a couple of `TODO(João)` entries — the
Etheryana and printf_f cards were added from a name only, so their
descriptions, repo links and years are placeholders. Search the repo for
`TODO(João)` to find every one.

## Logos

Client entries render as a generated monogram tile — one consistent system,
per-brand hue. To use a real logo, drop an SVG in `public/logos/` and set
`logo: "/logos/name.svg"` on that client.

## Assets

- `public/headshot.jpg` — hero portrait
- `public/joao_braz_en_cv.pdf` — linked from the hero and contact section
- `public/logos/`, `public/people/` — drop real brand marks and photos here

## Design notes

- **Type**: Fraunces (display, with its SOFT/WONK axes on), Instrument Sans
  (body), JetBrains Mono (labels). Headings spell out "and" rather than using
  `&` — Fraunces' ampersand is calligraphic to the point of being unreadable at
  heading size.
- **Colour**: one warm-paper light theme. Olive is the accent, sand the
  highlight, maroon the depth. Tokens sit at the top of `src/app/globals.css`.
- **Layers**: reusable classes (`.card`, `.chip`, `.pill`) live in
  `@layer components` so Tailwind utilities still override them at the call
  site. `* { border-color }` sits in `@layer base` for the same reason.
- **Motion**: everything respects `prefers-reduced-motion`. Counters render
  their real value on the server and only animate on a hydrated client, so
  crawlers and no-JS visitors never see a zero.

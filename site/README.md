# Portfolio site

Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS v4 · MDX. Bilingual (EN/ES).

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /en/ or /es/
npm run build    # static site in out/
```

## Structure
| Path | What |
|---|---|
| `app/[lang]/` | Routes per locale: home, projects, projects/[slug], about, insights, contact |
| `app/(root)/` | `/` → picks language (saved choice → browser → English) |
| `dictionaries/` | UI strings; `es.ts` is type-checked against `en.ts` |
| `content/projects/<slug>/` | One folder per project: `meta.json`, `en.mdx`, `es.mdx` — see `_template/README.md` |
| `components/ui` | Design-system primitives (Container, Kicker, Tag, ButtonLink, StatusDot…) |
| `components/mdx` | Blocks usable inside case studies (Callout, Figure, Metric, Pipeline, ChurnExplorer) |
| `data/kpis.json` | Output of `projects/01-data-bi`, regenerated on every deploy |
| `lib/site.ts` | Name, links — placeholders until filled in |

Design tokens (colors, fonts) live in `app/globals.css`.

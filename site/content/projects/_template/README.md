# Adding a project

1. Copy this folder to `content/projects/<your-slug>/` (folders starting with `_` are ignored).
2. Edit `meta.json`:
   - `specialties`: any of `bi`, `analytics`, `ml`, `ml-eng`, `ai`, `mlops` (the first one picks the card figure).
   - `status`: `live`, `in-progress` or `planned`.
   - `placeholder`: set to `false` once the content is real.
   - `featured`: `true` to show it on the home page.
   - `metrics`: only figures produced by your code.
3. Write the case study in `en.mdx` and `es.mdx`. Each `## Heading` becomes an entry in the table of contents.
   Available components: `<Callout>`, `<Figure>`, `<Metric>`, `<MetricGrid>`, `<Pipeline>`, `<ChurnExplorer>`.
4. Run `npm run build`. The project appears in the catalog, filters, sitemap and its own page automatically.

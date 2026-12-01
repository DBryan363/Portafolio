# Decision log
- **Domain: retail banking.** Chosen for target roles.
- **Synthetic data.** No PII/licence/login issues; planted churn signal enables ground-truth validation. Schema is stable so a real dataset (e.g. Berka) can replace it.
- **DuckDB.** Zero-infra analytical warehouse, SQL-first, free; mirrors Redshift/Athena patterns.
- **Next.js static export on GitHub Pages.** Free, no server; bilingual routes, MDX case studies, KPIs exported as JSON by the pipeline and read at build time.
- **AWS free tier for serving (project 04)**, designed to stay at ~$0.

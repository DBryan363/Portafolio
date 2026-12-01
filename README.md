# Banking Analytics Portfolio

End-to-end portfolio built around **one retail-banking case**: BI → business analytics → ML → ML engineering → AI → MLOps.

| # | Project | Status |
|---|---|---|
| 01 | Data & BI (DuckDB star schema, SQL KPIs) | ✅ shipped |
| 02 | Business analytics (cohorts, A/B) | ⏳ next |
| 03 | Churn & credit-risk ML | planned |
| 04 | ML serving (FastAPI, Docker, AWS free tier) | planned |
| 05 | AI / RAG over banking policies | planned |
| 06 | MLOps & monitoring (drift, retraining) | planned |

## Run project 01
```bash
python -m venv .venv && . .venv/bin/activate
pip install -r projects/01-data-bi/requirements.txt
python projects/01-data-bi/src/generate_data.py
python projects/01-data-bi/src/build_warehouse.py   # also writes web/data/kpis.json
pytest projects/01-data-bi -q
python -m http.server -d web 8000                   # open http://localhost:8000
```

## Principles
Business-metric-first, reproducible, tested, decisions documented in `docs/`. Data is synthetic (no PII) with a planted signal so models are validated against ground truth.

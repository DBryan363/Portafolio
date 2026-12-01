import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parents[1] / "src"))

from build_warehouse import build, run_kpis
from generate_data import generate


def test_generation_is_deterministic():
    a, b = generate(300, seed=1), generate(300, seed=1)
    assert a["customers"].equals(b["customers"])


def test_pipeline_integrity(tmp_path):
    for name, df in generate(500, seed=7).items():
        df.to_csv(tmp_path / f"{name}.csv", index=False)
    con = build(tmp_path)
    # No orphan transactions, one row per customer.
    assert con.execute("SELECT count(*) FROM fact_transactions WHERE customer_id IS NULL").fetchone()[0] == 0
    assert con.execute("SELECT count(*) = count(DISTINCT customer_id) FROM dim_customer").fetchone()[0]
    kpis = run_kpis(con)
    assert {"churn_by_segment", "monthly_volume", "churn_by_product_count"} <= kpis.keys()


def test_planted_signal_more_products_less_churn():
    import pandas as pd  # noqa: F401
    d = generate(4000, seed=3)
    n = d["accounts"].groupby("customer_id").size()
    c = d["customers"].set_index("customer_id").join(n.rename("n"))
    assert c[c.n == 1].churned.mean() > c[c.n == 4].churned.mean()

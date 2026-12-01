"""Load raw CSVs into DuckDB, build the star schema, export KPI tables as JSON."""
from __future__ import annotations

import json
import re
from pathlib import Path

import duckdb

ROOT = Path(__file__).parents[1]


def build(data_dir: Path = ROOT / "data", db_path: str | Path = ":memory:") -> duckdb.DuckDBPyConnection:
    con = duckdb.connect(str(db_path))
    for name in ("customers", "accounts", "transactions"):
        con.execute(f"CREATE OR REPLACE TABLE raw_{name} AS SELECT * FROM read_csv_auto('{data_dir / name}.csv')")
    con.execute((ROOT / "sql" / "schema.sql").read_text())
    return con


def run_kpis(con: duckdb.DuckDBPyConnection) -> dict[str, list[dict]]:
    text = (ROOT / "sql" / "kpis.sql").read_text()
    out = {}
    for block in re.split(r"-- name: ", text)[1:]:
        name, _, sql = block.partition("\n")
        out[name.strip()] = con.execute(sql).df().to_dict("records")
    return out


if __name__ == "__main__":
    con = build(db_path=ROOT / "data" / "bank.duckdb")
    kpis = run_kpis(con)
    dest = ROOT.parents[1] / "site" / "data" / "kpis.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(kpis, indent=2, default=str))
    print(f"wrote {dest} ({len(kpis)} KPI tables)")

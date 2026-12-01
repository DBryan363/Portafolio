"""Generate a reproducible synthetic retail-bank dataset.

Synthetic on purpose: no PII, no licence issues, no Kaggle login, and the
churn signal is *planted* so downstream models can be validated against a
known ground truth. Swap in a real dataset (e.g. Berka) behind the same schema.
"""
from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
import pandas as pd

SEGMENTS = {"Mass": 0.65, "Affluent": 0.27, "Private": 0.08}
PRODUCTS = ["Checking", "Savings", "Credit Card", "Personal Loan", "Mortgage"]
CHANNELS = ["Branch", "Mobile", "Web", "ATM"]
CATEGORIES = ["Groceries", "Utilities", "Travel", "Dining", "Salary", "Transfer", "Retail", "Healthcare"]
START, END = pd.Timestamp("2024-01-01"), pd.Timestamp("2025-12-31")


def generate(n_customers: int = 5000, seed: int = 42) -> dict[str, pd.DataFrame]:
    rng = np.random.default_rng(seed)

    seg = rng.choice(list(SEGMENTS), n_customers, p=list(SEGMENTS.values()))
    base_income = {"Mass": 28_000, "Affluent": 75_000, "Private": 220_000}
    income = np.array([rng.lognormal(np.log(base_income[s]), 0.3) for s in seg]).round(0)
    customers = pd.DataFrame(
        {
            "customer_id": np.arange(1, n_customers + 1),
            "segment": seg,
            "age": rng.integers(18, 80, n_customers),
            "annual_income": income,
            "region": rng.choice(["North", "South", "East", "West", "Central"], n_customers),
            "signup_date": START - pd.to_timedelta(rng.integers(0, 3650, n_customers), unit="D"),
        }
    )

    # Accounts: 1-4 products per customer.
    rows = []
    for cid in customers.customer_id:
        for p in rng.choice(PRODUCTS, rng.integers(1, 5), replace=False):
            rows.append((cid, p))
    accounts = pd.DataFrame(rows, columns=["customer_id", "product"])
    accounts.insert(0, "account_id", np.arange(1, len(accounts) + 1))
    accounts["balance"] = (rng.lognormal(8, 1.2, len(accounts))).round(2)

    # Transactions.
    n_tx = len(accounts) * 40
    acc_ids = rng.choice(accounts.account_id, n_tx)
    span = (END - START).days
    tx = pd.DataFrame(
        {
            "transaction_id": np.arange(1, n_tx + 1),
            "account_id": acc_ids,
            "tx_date": START + pd.to_timedelta(rng.integers(0, span, n_tx), unit="D"),
            "amount": rng.lognormal(4.2, 1.0, n_tx).round(2),
            "category": rng.choice(CATEGORIES, n_tx),
            "channel": rng.choice(CHANNELS, n_tx, p=[0.1, 0.45, 0.3, 0.15]),
        }
    )

    # Planted churn signal: few products, low activity, older tenure-less customers churn more.
    n_prod = accounts.groupby("customer_id").size().reindex(customers.customer_id).to_numpy()
    activity = (
        tx.merge(accounts[["account_id", "customer_id"]], on="account_id")
        .groupby("customer_id").size().reindex(customers.customer_id).fillna(0).to_numpy()
    )
    z = -1.2 - 0.6 * (n_prod - 2) - 0.015 * (activity - activity.mean()) + 0.02 * (customers.age.to_numpy() - 45)
    p = 1 / (1 + np.exp(-z))
    customers["churned"] = (rng.random(n_customers) < p).astype(int)

    return {"customers": customers, "accounts": accounts, "transactions": tx}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--customers", type=int, default=5000)
    ap.add_argument("--seed", type=int, default=42)
    ap.add_argument("--out", type=Path, default=Path(__file__).parents[1] / "data")
    a = ap.parse_args()
    a.out.mkdir(parents=True, exist_ok=True)
    for name, df in generate(a.customers, a.seed).items():
        df.to_csv(a.out / f"{name}.csv", index=False)
        print(f"{name}: {len(df):,} rows")


if __name__ == "__main__":
    main()

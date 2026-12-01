-- Star schema. Raw CSVs are loaded by build_warehouse.py as raw_* tables.
CREATE OR REPLACE TABLE dim_customer AS
SELECT customer_id, segment, age,
       CASE WHEN age < 30 THEN '18-29' WHEN age < 45 THEN '30-44'
            WHEN age < 60 THEN '45-59' ELSE '60+' END AS age_band,
       annual_income, region, CAST(signup_date AS DATE) AS signup_date, churned
FROM raw_customers;

CREATE OR REPLACE TABLE dim_account AS
SELECT account_id, customer_id, product, balance FROM raw_accounts;

CREATE OR REPLACE TABLE dim_date AS
SELECT d::DATE AS date_key, year(d) AS year, month(d) AS month,
       strftime(d, '%Y-%m') AS year_month, quarter(d) AS quarter
FROM generate_series(DATE '2024-01-01', DATE '2025-12-31', INTERVAL 1 DAY) t(d);

CREATE OR REPLACE TABLE fact_transactions AS
SELECT t.transaction_id, t.account_id, a.customer_id,
       CAST(t.tx_date AS DATE) AS date_key, t.amount, t.category, t.channel
FROM raw_transactions t JOIN raw_accounts a USING (account_id);

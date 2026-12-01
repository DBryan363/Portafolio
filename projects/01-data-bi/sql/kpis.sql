-- name: churn_by_segment
SELECT segment, count(*) AS customers, round(100.0 * avg(churned), 2) AS churn_rate_pct
FROM dim_customer GROUP BY segment ORDER BY churn_rate_pct DESC;

-- name: monthly_volume
SELECT d.year_month, count(*) AS transactions, round(sum(f.amount), 0) AS volume
FROM fact_transactions f JOIN dim_date d USING (date_key)
GROUP BY d.year_month ORDER BY d.year_month;

-- name: channel_mix
SELECT channel, round(100.0 * count(*) / sum(count(*)) OVER (), 2) AS share_pct
FROM fact_transactions GROUP BY channel ORDER BY share_pct DESC;

-- name: product_penetration
SELECT product, count(DISTINCT customer_id) AS customers,
       round(100.0 * count(DISTINCT customer_id) / (SELECT count(*) FROM dim_customer), 2) AS penetration_pct
FROM dim_account GROUP BY product ORDER BY penetration_pct DESC;

-- name: churn_by_product_count
SELECT n_products, count(*) AS customers, round(100.0 * avg(churned), 2) AS churn_rate_pct
FROM (SELECT c.customer_id, c.churned, count(a.account_id) AS n_products
      FROM dim_customer c JOIN dim_account a USING (customer_id) GROUP BY ALL)
GROUP BY n_products ORDER BY n_products;

-- name: summary
SELECT (SELECT count(*) FROM dim_customer) AS customers,
       (SELECT count(*) FROM fact_transactions) AS transactions,
       (SELECT round(sum(amount), 0) FROM fact_transactions) AS volume,
       (SELECT round(100.0 * avg(churned), 1) FROM dim_customer) AS churn_rate_pct;

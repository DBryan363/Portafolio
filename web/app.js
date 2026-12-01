const bars = (id, rows, label, val) => {
  const el = document.getElementById(id), max = Math.max(...rows.map(r => r[val]));
  el.innerHTML = rows.map(r =>
    `<div class="row"><span>${r[label]}</span><i style="width:${(r[val] / max) * 100}%"></i><b>${r[val]}</b></div>`).join("");
};
const spark = (id, rows, val) => {
  const v = rows.map(r => r[val]), lo = Math.min(...v), hi = Math.max(...v);
  const pts = v.map((y, i) => `${(i / (v.length - 1)) * 300},${110 - ((y - lo) / (hi - lo || 1)) * 100}`);
  document.getElementById(id).innerHTML =
    `<svg viewBox="0 0 300 120" preserveAspectRatio="none" role="img" aria-label="Monthly volume trend"><path d="M${pts.join(" L")}"/></svg>`;
};
fetch("data/kpis.json").then(r => r.json()).then(k => {
  bars("c-seg", k.churn_by_segment, "segment", "churn_rate_pct");
  bars("c-prod", k.churn_by_product_count.map(r => ({ ...r, n_products: r.n_products + " prod." })), "n_products", "churn_rate_pct");
  bars("c-chan", k.channel_mix, "channel", "share_pct");
  spark("c-vol", k.monthly_volume, "volume");
}).catch(() => { document.querySelector("#kpis .grid").innerHTML = "<p>Run the pipeline to generate KPIs.</p>"; });

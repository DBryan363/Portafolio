const PALETTE = ["#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899", "#6366f1"];
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : String(n);

// Reveal sections on scroll.
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

function countUp(el, target, render) {
  const t0 = performance.now(), dur = 1200;
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = render(target * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function bars(id, rows, label, val, color) {
  const el = document.getElementById(id), max = Math.max(...rows.map(r => r[val]));
  el.innerHTML = rows.map((r, i) => `<div class="row"><span>${r[label]}</span>
    <div class="track"><i style="background:${color || PALETTE[i % PALETTE.length]}" data-w="${(r[val] / max) * 100}"></i></div>
    <b>${r[val]}%</b></div>`).join("");
  requestAnimationFrame(() => setTimeout(() => el.querySelectorAll("i").forEach(i => (i.style.width = i.dataset.w + "%")), 150));
}

function area(id, rows) {
  const v = rows.map(r => r.volume), W = 600, H = 220, pad = { l: 24, r: 24, t: 22, b: 26 };
  const lo = Math.min(...v) * 0.97, hi = Math.max(...v) * 1.01;
  const x = i => pad.l + (i / (v.length - 1)) * (W - pad.l - pad.r);
  const y = n => pad.t + (1 - (n - lo) / (hi - lo)) * (H - pad.t - pad.b);
  const line = v.map((n, i) => `${x(i)},${y(n)}`).join(" L");
  const labels = rows.map((r, i) => (i % 3 === 0 ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${r.year_month.replace("-", "·")}</text>` : "")).join("");
  const peak = v.indexOf(Math.max(...v));
  document.getElementById(id).innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Monthly transaction volume">
      <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0ea5e9" stop-opacity=".35"/><stop offset="1" stop-color="#0ea5e9" stop-opacity="0"/></linearGradient></defs>
      <path d="M${line} L${x(v.length - 1)},${H - pad.b} L${x(0)},${H - pad.b} Z" fill="url(#ga)"/>
      <path d="M${line}" fill="none" stroke="#0ea5e9" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="${x(peak)}" cy="${y(v[peak])}" r="5" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
      <text x="${x(peak)}" y="${y(v[peak]) - 10}" text-anchor="middle" style="font-weight:600">${fmt(v[peak])}</text>
      ${labels}
    </svg>`;
}

function donut(id, rows) {
  const R = 52, C = 2 * Math.PI * R;
  let off = 0;
  const arcs = rows.map((r, i) => {
    const len = (r.share_pct / 100) * C;
    const s = `<circle r="${R}" cx="65" cy="65" fill="none" stroke="${PALETTE[i]}" stroke-width="18"
      stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-off}" transform="rotate(-90 65 65)"/>`;
    off += len;
    return s;
  }).join("");
  document.getElementById(id).innerHTML = `
    <svg viewBox="0 0 130 130" role="img" aria-label="Channel mix">${arcs}
      <text x="65" y="62" text-anchor="middle" style="font:700 18px Inter;fill:currentColor">${rows[0].share_pct.toFixed(0)}%</text>
      <text x="65" y="80" text-anchor="middle" style="font:500 10px Inter;fill:currentColor;opacity:.6">${rows[0].channel}</text></svg>
    <ul class="legend">${rows.map((r, i) => `<li><i style="background:${PALETTE[i]}"></i>${r.channel}<b>${r.share_pct}%</b></li>`).join("")}</ul>`;
}

fetch("data/kpis.json").then(r => r.json()).then(k => {
  const s = k.summary[0];
  document.querySelectorAll("#stats b").forEach(el => {
    const key = el.dataset.k, val = s[key];
    const render = key === "churn_rate_pct" ? n => n.toFixed(1) + "%" : key === "volume" ? n => "$" + fmt(n) : n => fmt(Math.round(n));
    countUp(el, val, render);
  });
  const prod = k.churn_by_product_count;
  const ratio = prod[0].churn_rate_pct / prod[prod.length - 1].churn_rate_pct;
  document.getElementById("insight-num").textContent = ratio.toFixed(0) + "×";
  bars("c-prod", prod.map(r => ({ ...r, n: r.n_products + (r.n_products > 1 ? " products" : " product") })), "n", "churn_rate_pct");
  bars("c-seg", k.churn_by_segment, "segment", "churn_rate_pct", "#8b5cf6");
  donut("c-chan", k.channel_mix);
  area("c-vol", k.monthly_volume);
}).catch(() => {
  document.querySelector(".dash").innerHTML = "<p>Run the pipeline to generate KPIs.</p>";
});

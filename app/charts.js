// Grafik SVG hand-rolled untuk DompetKeluarga — tanpa library, tanpa network.
// Dua jenis grafik: batang vertikal per kategori dan batang ganda
// pemasukan vs pengeluaran per bulan.

export function formatJt(n) {
  return (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Batang vertikal: [{label, value, color}]. Lebar 100%, tinggi tetap.
export function categoryBarChart(items, height = 240) {
  const max = Math.max(...items.map((i) => i.value), 1);
  const w = 640;
  const padB = 34;
  const padT = 26;
  const plotH = height - padB - padT;
  const slot = w / items.length;
  const barW = Math.min(44, slot * 0.55);
  let bars = '';
  items.forEach((it, i) => {
    const h = Math.max(2, (it.value / max) * plotH);
    const x = slot * i + (slot - barW) / 2;
    const y = padT + (plotH - h);
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="4" fill="${it.color}"><title>${esc(it.label)}: Rp${it.value.toLocaleString('id-ID')}</title></rect>`;
    bars += `<text x="${(slot * i + slot / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" fill="#334155">${formatJt(it.value)}</text>`;
    bars += `<text x="${(slot * i + slot / 2).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="#475569">${esc(it.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${height}" width="100%" role="img" aria-label="Grafik pengeluaran per kategori">${bars}<line x1="0" y1="${padT + plotH}" x2="${w}" y2="${padT + plotH}" stroke="#e2e8f0" /></svg>`;
}

// Batang ganda per bulan: [{label, income, expense}].
export function monthlyBarChart(months, height = 260) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.expense]), 1);
  const w = 680;
  const padB = 34;
  const padT = 26;
  const plotH = height - padB - padT;
  const slot = w / months.length;
  const barW = Math.min(30, slot * 0.28);
  let bars = '';
  months.forEach((m, i) => {
    const cx = slot * i + slot / 2;
    const hi = Math.max(2, (m.income / max) * plotH);
    const he = Math.max(2, (m.expense / max) * plotH);
    bars += `<rect x="${(cx - barW - 3).toFixed(1)}" y="${(padT + plotH - hi).toFixed(1)}" width="${barW}" height="${hi.toFixed(1)}" rx="3" fill="#0f766e"><title>${esc(m.label)} pemasukan: Rp${m.income.toLocaleString('id-ID')}</title></rect>`;
    bars += `<rect x="${(cx + 3).toFixed(1)}" y="${(padT + plotH - he).toFixed(1)}" width="${barW}" height="${he.toFixed(1)}" rx="3" fill="#d97706"><title>${esc(m.label)} pengeluaran: Rp${m.expense.toLocaleString('id-ID')}</title></rect>`;
    bars += `<text x="${cx.toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="#475569">${esc(m.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${height}" width="100%" role="img" aria-label="Grafik tren pemasukan dan pengeluaran 6 bulan">${bars}<line x1="0" y1="${padT + plotH}" x2="${w}" y2="${padT + plotH}" stroke="#e2e8f0" /></svg>`;
}

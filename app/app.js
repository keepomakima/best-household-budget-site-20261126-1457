// DompetKeluarga — logika situs. State hidup di memori sesi ini saja
// (tanpa localStorage, supaya angka awal selalu sama dengan data.js).
// Semua total dihitung ulang dari state setiap kali berubah, jadi
// tambah/ubah/hapus di satu halaman langsung tercermin di halaman lain.

import { SITE, CATEGORIES, INCOME, TRANSACTIONS, BILLS, GOALS, DEPOSITS, HISTORY } from './data.js';
import { categoryBarChart, monthlyBarChart } from './charts.js';

const state = {
  income: structuredClone(INCOME),
  transactions: structuredClone(TRANSACTIONS),
  bills: structuredClone(BILLS),
  goals: structuredClone(GOALS),
  deposits: structuredClone(DEPOSITS),
  budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
};
let editingTxnId = null;
let txnSeq = 100;

export const rp = (n) => 'Rp' + Number(n).toLocaleString('id-ID');
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};
export const catName = (id) => (CATEGORIES.find((c) => c.id === id) || { name: id }).name;
export const catColor = (id) => (CATEGORIES.find((c) => c.id === id) || { color: '#64748b' }).color;

export function totals() {
  const income = state.income.reduce((s, x) => s + x.amount, 0);
  const expense = state.transactions.reduce((s, x) => s + x.amount, 0);
  const byCategory = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  const budgetTotal = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const savedTotal = state.goals.reduce((s, g) => s + g.saved, 0);
  return { income, expense, remaining: income - expense, byCategory, budgetTotal, savedTotal };
}

function statCard(label, value, sub, cls = '') {
  return `<div class="card stat"><div class="label">${label}</div><div class="value ${cls}">${value}</div><div class="sub">${sub}</div></div>`;
}

function txnRows(list) {
  return list
    .map(
      (t) => `<tr><td>${fmtDate(t.date)}</td><td>${esc(t.desc)}</td><td>${catName(t.category)}</td><td class="num">${rp(t.amount)}</td></tr>`,
    )
    .join('');
}

function budgetBar(catId, spent) {
  const budget = state.budgets[catId];
  const p = pct(spent, budget);
  const cls = p > 100 ? 'over' : p >= 85 ? 'near' : '';
  const fillCls = p > 100 ? 'over' : p >= 85 ? 'near' : '';
  return `<div class="budget-row">
    <div class="budget-top"><span>${catName(catId)}</span><span class="pct ${cls}">${p}% dari anggaran</span></div>
    <div class="bar"><div class="fill ${fillCls}" style="width:${Math.min(p, 100)}%;background:${catColor(catId)}"></div></div>
    <div class="budget-meta"><span>Terpakai ${rp(spent)}</span><span>Anggaran ${rp(budget)} &middot; Sisa ${rp(budget - spent)}</span></div>
  </div>`;
}

// ---------- Dashboard ----------
function renderDashboard() {
  const t = totals();
  const el = (id) => document.getElementById(id);
  el('stat-income').innerHTML = statCard('Pemasukan November', rp(t.income), `${state.income.length} sumber pemasukan`);
  el('stat-expense').innerHTML = statCard('Pengeluaran November', rp(t.expense), `${state.transactions.length} transaksi &middot; dari anggaran ${rp(t.budgetTotal)}`);
  el('stat-remaining').innerHTML = statCard('Sisa Anggaran', rp(t.remaining), `${pct(t.remaining, t.income)}% dari pemasukan belum terpakai`, t.remaining >= 0 ? 'good' : 'bad');
  el('stat-saved').innerHTML = statCard('Total Tabungan', rp(t.savedTotal), `3 target &middot; setoran November ${rp(state.deposits.reduce((s, d) => s + d.amount, 0))}`);
  el('chart-categories').innerHTML = categoryBarChart(
    CATEGORIES.map((c) => ({ label: c.name, value: t.byCategory[c.id], color: c.color })),
  );
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  el('recent-txns').innerHTML = `<table class="compact"><thead><tr><th>Tanggal</th><th>Transaksi</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>${txnRows(recent)}</tbody></table>`;
  const upcoming = state.bills.filter((b) => b.status === 'belum').sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
  el('upcoming-bills').innerHTML = upcoming
    .map((b) => `<div class="budget-row"><div class="budget-top"><span>${esc(b.name)}</span><span class="pct">${rp(b.amount)}</span></div><div class="budget-meta"><span>Jatuh tempo ${fmtDate(b.due)}</span><span class="chip due">Belum lunas</span></div></div>`)
    .join('');
  el('budget-snapshot').innerHTML = CATEGORIES.map((c) => budgetBar(c.id, t.byCategory[c.id])).join('');
}

// ---------- Pemasukan ----------
function renderIncome() {
  const t = totals();
  document.getElementById('income-total').textContent = rp(t.income);
  document.getElementById('income-count').textContent = `${state.income.length} sumber pemasukan di November 2026`;
  document.getElementById('income-rows').innerHTML = [...state.income]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(
      (x) => `<tr><td>${fmtDate(x.date)}</td><td>${esc(x.source)}</td><td class="muted">${esc(x.note || '')}</td><td class="num">${rp(x.amount)}</td><td><button class="danger small" data-action="delete-income" data-id="${x.id}">Hapus</button></td></tr>`,
    )
    .join('');
  document.getElementById('income-sum').textContent = rp(t.income);
}

function bindIncomeForm() {
  const form = document.getElementById('add-income-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const amount = Number(fd.get('amount'));
    if (!fd.get('source') || !amount || amount <= 0 || !fd.get('date')) return;
    state.income.push({
      id: 'inc-x' + Date.now(),
      source: String(fd.get('source')).trim(),
      amount,
      date: String(fd.get('date')),
      note: String(fd.get('note') || '').trim(),
    });
    form.reset();
    document.getElementById('income-date').value = '2026-11-26';
    renderIncome();
    document.getElementById('income-notice').textContent = 'Pemasukan baru ditambahkan — total pemasukan di semua halaman ikut berubah.';
  });
  document.getElementById('income-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="delete-income"]');
    if (!btn) return;
    state.income = state.income.filter((x) => x.id !== btn.dataset.id);
    renderIncome();
  });
}

// ---------- Pengeluaran ----------
function renderExpenses() {
  const t = totals();
  const filter = document.getElementById('filter-category').value;
  const sort = document.getElementById('sort-txn').value;
  let list = [...state.transactions];
  if (filter !== 'semua') list = list.filter((x) => x.category === filter);
  if (sort === 'tanggal-desc') list.sort((a, b) => b.date.localeCompare(a.date));
  if (sort === 'tanggal-asc') list.sort((a, b) => a.date.localeCompare(b.date));
  if (sort === 'jumlah-desc') list.sort((a, b) => b.amount - a.amount);
  if (sort === 'jumlah-asc') list.sort((a, b) => a.amount - b.amount);
  document.getElementById('expense-total').textContent = rp(t.expense);
  document.getElementById('expense-count').textContent = `${list.length} dari ${state.transactions.length} transaksi`;
  document.getElementById('expense-rows').innerHTML = list
    .map(
      (x) => `<tr><td>${fmtDate(x.date)}</td><td>${esc(x.desc)}</td><td>${catName(x.category)}</td><td class="num">${rp(x.amount)}</td><td><button class="secondary small" data-action="edit-txn" data-id="${x.id}">Ubah</button> <button class="danger small" data-action="delete-txn" data-id="${x.id}">Hapus</button></td></tr>`,
    )
    .join('');
  document.getElementById('expense-sum').textContent = rp(list.reduce((s, x) => s + x.amount, 0));
}

function bindExpensePage() {
  const form = document.getElementById('add-txn-form');
  const fillForm = (tx) => {
    document.getElementById('txn-desc').value = tx.desc;
    document.getElementById('txn-category').value = tx.category;
    document.getElementById('txn-amount').value = tx.amount;
    document.getElementById('txn-date').value = tx.date;
    document.getElementById('txn-submit').textContent = 'Simpan perubahan';
    document.getElementById('txn-cancel').hidden = false;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const amount = Number(fd.get('amount'));
    if (!fd.get('desc') || !amount || amount <= 0 || !fd.get('date')) return;
    const data = {
      desc: String(fd.get('desc')).trim(),
      category: String(fd.get('category')),
      amount,
      date: String(fd.get('date')),
    };
    if (editingTxnId) {
      const tx = state.transactions.find((x) => x.id === editingTxnId);
      if (tx) Object.assign(tx, data);
      editingTxnId = null;
      document.getElementById('txn-submit').textContent = 'Tambah transaksi';
      document.getElementById('txn-cancel').hidden = true;
    } else {
      state.transactions.push({ id: 'tx-x' + txnSeq++, ...data });
    }
    form.reset();
    document.getElementById('txn-date').value = '2026-11-26';
    renderExpenses();
    document.getElementById('expense-notice').textContent = 'Transaksi tersimpan — total, grafik, dan anggaran ikut berubah.';
  });
  document.getElementById('txn-cancel').addEventListener('click', () => {
    editingTxnId = null;
    form.reset();
    document.getElementById('txn-submit').textContent = 'Tambah transaksi';
    document.getElementById('txn-cancel').hidden = true;
  });
  document.getElementById('filter-category').addEventListener('change', renderExpenses);
  document.getElementById('sort-txn').addEventListener('change', renderExpenses);
  document.getElementById('expense-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    if (btn.dataset.action === 'delete-txn') {
      state.transactions = state.transactions.filter((x) => x.id !== btn.dataset.id);
      renderExpenses();
    } else if (btn.dataset.action === 'edit-txn') {
      const tx = state.transactions.find((x) => x.id === btn.dataset.id);
      if (!tx) return;
      editingTxnId = tx.id;
      fillForm(tx);
      document.getElementById('txn-desc').focus();
    }
  });
}

// ---------- Anggaran ----------
function renderBudgets() {
  const t = totals();
  document.getElementById('budget-total').textContent = rp(t.budgetTotal);
  document.getElementById('budget-spent').textContent = rp(t.expense);
  document.getElementById('budget-remaining').textContent = rp(t.budgetTotal - t.expense);
  document.getElementById('budget-cards').innerHTML = CATEGORIES.map((c) => {
    const spent = t.byCategory[c.id];
    const p = pct(spent, state.budgets[c.id]);
    const cls = p > 100 ? 'over' : p >= 85 ? 'near' : '';
    return `<div class="card">
      ${budgetBar(c.id, spent)}
      <form class="add-form" data-budget-form="${c.id}" style="margin-top:12px">
        <div><label for="budget-${c.id}">Ubah batas anggaran (Rp)</label>
        <input id="budget-${c.id}" name="budget" type="number" min="0" step="50000" value="${state.budgets[c.id]}"></div>
        <div><button type="submit" class="secondary small">Simpan batas</button> <span class="small muted" data-budget-note="${c.id}"></span></div>
      </form></div>`;
  }).join('');
  document.querySelectorAll('[data-budget-form]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = Number(new FormData(f).get('budget'));
      if (Number.isFinite(v) && v >= 0) {
        state.budgets[f.dataset.budgetForm] = v;
        renderBudgets();
        const note = document.querySelector(`[data-budget-note="${f.dataset.budgetForm}"]`);
        if (note) note.textContent = 'Batas disimpan.';
      }
    });
  });
}

// ---------- Tagihan ----------
function renderBills() {
  const paid = state.bills.filter((b) => b.status === 'lunas');
  const unpaid = state.bills.filter((b) => b.status === 'belum');
  const sum = (list) => list.reduce((s, b) => s + b.amount, 0);
  document.getElementById('bills-total').textContent = rp(sum(state.bills));
  document.getElementById('bills-paid').textContent = rp(sum(paid));
  document.getElementById('bills-unpaid').textContent = rp(sum(unpaid));
  document.getElementById('bills-count').textContent = `${paid.length} lunas dari ${state.bills.length} tagihan`;
  document.getElementById('bill-rows').innerHTML = [...state.bills]
    .sort((a, b) => a.due.localeCompare(b.due))
    .map((b) => {
      const chip = b.status === 'lunas' ? '<span class="chip paid">Lunas</span>' : '<span class="chip due">Belum lunas</span>';
      const action =
        b.status === 'lunas'
          ? `<button class="secondary small" data-action="unpay-bill" data-id="${b.id}">Batalkan lunas</button>`
          : `<button class="small" data-action="pay-bill" data-id="${b.id}">Tandai lunas</button>`;
      return `<tr><td>${esc(b.name)}</td><td>${fmtDate(b.due)}</td><td class="num">${rp(b.amount)}</td><td>${b.paidDate ? fmtDate(b.paidDate) : '—'}</td><td>${chip}</td><td>${action}</td></tr>`;
    })
    .join('');
}

function bindBills() {
  document.getElementById('bill-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const bill = state.bills.find((b) => b.id === btn.dataset.id);
    if (!bill) return;
    if (btn.dataset.action === 'pay-bill') {
      bill.status = 'lunas';
      bill.paidDate = '2026-11-26';
      const txnId = 'tx-bill-' + bill.id;
      bill.txnId = txnId;
      state.transactions.push({ id: txnId, date: '2026-11-26', desc: bill.name, category: 'tagihan', amount: bill.amount });
      document.getElementById('bill-notice').textContent = `${bill.name} ditandai lunas — ${rp(bill.amount)} masuk ke pengeluaran kategori Tagihan.`;
    } else if (btn.dataset.action === 'unpay-bill') {
      bill.status = 'belum';
      bill.paidDate = null;
      if (bill.txnId) state.transactions = state.transactions.filter((x) => x.id !== bill.txnId);
      bill.txnId = null;
      document.getElementById('bill-notice').textContent = `${bill.name} dibatalkan — transaksinya dihapus dari pengeluaran Tagihan.`;
    }
    renderBills();
  });
}

// ---------- Tabungan ----------
function renderGoals() {
  const t = totals();
  document.getElementById('goals-total').textContent = rp(t.savedTotal);
  document.getElementById('goals-deposits').textContent = rp(state.deposits.reduce((s, d) => s + d.amount, 0));
  document.getElementById('goal-cards').innerHTML = state.goals
    .map((g) => {
      const p = pct(g.saved, g.target);
      return `<div class="card"><h3>${esc(g.name)}</h3>
      <div class="goal-pct">${p}%</div>
      <div class="bar"><div class="fill" style="width:${Math.min(p, 100)}%;background:var(--teal)"></div></div>
      <div class="budget-meta"><span>Terkumpul ${rp(g.saved)}</span><span>Target ${rp(g.target)}</span></div>
      <p class="small muted">Kurang ${rp(g.target - g.saved)} lagi. ${esc(g.note)}</p></div>`;
    })
    .join('');
  document.getElementById('deposit-rows').innerHTML = [...state.deposits]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((d) => {
      const g = state.goals.find((x) => x.id === d.goalId);
      return `<tr><td>${fmtDate(d.date)}</td><td>${g ? esc(g.name) : '—'}</td><td class="num">${rp(d.amount)}</td></tr>`;
    })
    .join('');
}

function bindGoals() {
  const form = document.getElementById('add-deposit-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const amount = Number(fd.get('amount'));
    const goal = state.goals.find((g) => g.id === fd.get('goal'));
    if (!goal || !amount || amount <= 0 || !fd.get('date')) return;
    goal.saved += amount;
    state.deposits.push({ id: 'dep-x' + Date.now(), goalId: goal.id, amount, date: String(fd.get('date')) });
    form.reset();
    document.getElementById('deposit-date').value = '2026-11-26';
    renderGoals();
    document.getElementById('goal-notice').textContent = `Setoran ${rp(amount)} ke ${goal.name} tersimpan — progres target ikut naik.`;
  });
}

// ---------- Laporan ----------
function monthData(label) {
  if (label === SITE.monthLabel) {
    const t = totals();
    return { month: label, income: t.income, expense: t.expense, byCategory: t.byCategory };
  }
  const h = HISTORY.find((x) => x.month === label);
  return h ? { month: h.month, income: h.income, expense: h.expense, byCategory: h.byCategory } : null;
}

function renderReport() {
  const sel = document.getElementById('month-select');
  const m = monthData(sel.value);
  if (!m) return;
  const t = totals();
  document.getElementById('report-income').textContent = rp(m.income);
  document.getElementById('report-expense').textContent = rp(m.expense);
  document.getElementById('report-remaining').textContent = rp(m.income - m.expense);
  document.getElementById('report-rate').textContent = pct(m.income - m.expense, m.income) + '%';
  const months = HISTORY.map((h) => ({ label: h.month.replace(' 2026', ''), income: h.income, expense: h.expense }));
  months.push({ label: 'Nov', income: t.income, expense: t.expense });
  document.getElementById('chart-trend').innerHTML = monthlyBarChart(months);
  const rows = CATEGORIES.map((c) => ({ ...c, spent: m.byCategory[c.id] || 0 })).sort((a, b) => b.spent - a.spent);
  document.getElementById('report-rows').innerHTML = rows
    .map(
      (c) => `<tr><td><span class="dot" style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${c.color};margin-right:8px"></span>${c.name}</td><td class="num">${rp(c.spent)}</td><td class="num">${pct(c.spent, m.expense)}%</td><td class="num">${rp(c.budget)}</td></tr>`,
    )
    .join('');
  const top = rows[0];
  const prev = HISTORY[HISTORY.length - 1];
  const delta = m.expense - prev.expense;
  document.getElementById('report-insight').textContent =
    `Bulan ${m.month}: kategori terbesar adalah ${top.name} (${rp(top.spent)}, ${pct(top.spent, m.expense)}% dari pengeluaran). ` +
    (m.month === SITE.monthLabel
      ? `Pengeluaran ${delta >= 0 ? 'naik' : 'turun'} ${rp(Math.abs(delta))} dibanding Oktober 2026 (${rp(prev.expense)}).`
      : `Sisa bulan ini ${rp(m.income - m.expense)} (${pct(m.income - m.expense, m.income)}% dari pemasukan).`);
}

function bindReport() {
  const sel = document.getElementById('month-select');
  sel.innerHTML =
    HISTORY.map((h) => `<option value="${h.month}">${h.month}</option>`).join('') +
    `<option value="${SITE.monthLabel}" selected>${SITE.monthLabel}</option>`;
  sel.addEventListener('change', renderReport);
}

// ---------- Boot ----------
const page = document.body.dataset.page;
document.querySelectorAll('.month-badge').forEach((b) => (b.textContent = SITE.monthLabel));
if (page === 'dashboard') renderDashboard();
if (page === 'pemasukan') { renderIncome(); bindIncomeForm(); }
if (page === 'pengeluaran') { renderExpenses(); bindExpensePage(); }
if (page === 'anggaran') renderBudgets();
if (page === 'tagihan') { renderBills(); bindBills(); }
if (page === 'tabungan') { renderGoals(); bindGoals(); }
if (page === 'laporan') { bindReport(); renderReport(); }
window.__shotReady = true;

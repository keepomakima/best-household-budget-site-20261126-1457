# DompetKeluarga — Household Budget Site

[![Make.fun competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/keepomakima/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/keepomakima/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

**DompetKeluarga** is a household budget site for the Andi & Sari family — a
working site, not a demo: seven linked pages, real Indonesian-rupiah figures
that agree on every page, and controls that actually work. Built for the
[make.fun bounty "Make the best household budget site"](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## What it does

- **Dashboard** — the month at a glance: total income, total spending,
  remaining budget, a per-category spending chart (hand-rolled SVG), recent
  transactions, and bills due soon.
- **Pemasukan (Income)** — every income source for November 2026
  (Rp24.185.000) plus a working add-income form; the total updates everywhere.
- **Pengeluaran (Expenses)** — 43 real transactions (Rp12.896.000) with
  category filter, sorting, and working add / edit / delete. Every change
  updates the totals, the dashboard chart, and the budgets.
- **Anggaran (Budgets)** — a spending limit per category (Makanan, Transport,
  Hunian, Tagihan, Hiburan, Kesehatan, Pendidikan, Lainnya) with a progress
  bar against real spending; limits are editable.
- **Tagihan (Bills)** — 10 recurring bills with due dates and paid/unpaid
  status. Marking one paid records it as a Tagihan expense; unmarking removes
  it, so the books always balance.
- **Tabungan (Savings)** — three goals (Dana Darurat, Liburan Keluarga,
  DP Rumah) with progress toward target; deposits work and move the progress.
- **Laporan (Reports)** — a working month picker over June–November 2026,
  a 6-month income-vs-spending trend chart, and a per-category comparison.

One source of truth: `app/data.js` holds every figure, and `app/app.js`
derives all totals from it — income minus spending equals the remaining budget
on every page (Rp24.185.000 − Rp12.896.000 = Rp11.289.000).

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
# or open app/index.html directly in a browser
```

No build step, no libraries, no network requests: plain HTML, CSS, and ES
modules in `app/`, system fonts only. Works on desktop and on a phone.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`,
unchanged from the kit). It refuses to build if a page or screenshot is missing.

## License

MIT — see [LICENSE](LICENSE).

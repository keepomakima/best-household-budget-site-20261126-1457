// DompetKeluarga — a household budget site for make.fun (Node 22, standard
// library only). The site is this directory's app/ folder: seven static pages
// (dashboard, income, expenses, budgets, bills, savings, reports) sharing one
// data.js as the single source of truth for every rupiah figure, plus
// hand-rolled SVG charts and no network at all. This program hands it in: it
// copies app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts as it is: the scorer requires dossier.json to be
// byte for byte what its own copy writes.
//
// Entrypoint contract for this entry:
//   * app/index.html exists and is the dashboard; the other six pages are
//     linked from the nav on every page.
//   * screenshots/ holds 4 views (the first by name is the cover, one is a
//     390 x 844 phone view); shots.json says which views they were taken of.
//   * The program exits non-zero if the dossier is missing or empty, or if
//     the expected hand-in is incomplete, so a broken hand-in fails here
//     instead of reaching the grader.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The seven pages of the budget site; every one must be present before the
// hand-in is built, so a missing page fails loudly instead of shipping a
// half-built site to the judge.
const EXPECTED_PAGES = [
  'index.html',
  'pemasukan.html',
  'pengeluaran.html',
  'anggaran.html',
  'tagihan.html',
  'tabungan.html',
  'laporan.html',
];
const EXPECTED_SHOTS = 4;

function fail(message) {
  throw new Error(`DompetKeluarga hand-in refused: ${message}`);
}

function checkEntry() {
  const appDir = join(here, 'app');
  if (!existsSync(join(appDir, 'index.html'))) fail('app/index.html is missing');
  for (const page of EXPECTED_PAGES) {
    if (!existsSync(join(appDir, page))) fail(`app/${page} is missing`);
  }
  const indexBytes = statSync(join(appDir, 'index.html')).size;
  if (indexBytes === 0 || indexBytes > 1024 * 1024) fail(`app/index.html is ${indexBytes} bytes`);
  const shotsDir = join(here, 'screenshots');
  if (!existsSync(shotsDir)) fail('screenshots/ is missing');
  const shots = readdirSync(shotsDir).filter((f) => !f.startsWith('.'));
  if (shots.length !== EXPECTED_SHOTS) fail(`expected ${EXPECTED_SHOTS} screenshots, found ${shots.length}`);
  for (const shot of shots) {
    const bytes = statSync(join(shotsDir, shot)).size;
    if (bytes === 0 || bytes > 256 * 1024) fail(`screenshots/${shot} is ${bytes} bytes`);
  }
}

checkEntry();

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Guard: the judge reads /output/dossier.json, so fail loudly here instead of
// handing in a missing or empty summary. This only reads back what was just
// written and never changes the dossier's bytes.
const dossierPath = join(out, 'dossier.json');
const dossierBytes = statSync(dossierPath).size;
if (dossierBytes === 0) throw new Error(`dossier empty: ${dossierPath}`);
console.log(`dossier written: ${dossierBytes} bytes -> ${dossierPath}`);

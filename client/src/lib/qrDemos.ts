/**
 * The table-ordering demo: one main QR that starts the demo, and four table QRs.
 * Each code opens the same demo restaurant at its own table, so orders arrive marked with the table.
 * (Decoded from the QR images Zaytable supplied.)
 */
const BASE = 'https://zippy-selkie-5b4945.netlify.app/menu/';

export type QrDemo = { id: string; table: string; label: string; url: string };

export const MAIN_QR: QrDemo = {
  id: 'main',
  table: 'T05',
  label: 'Main QR',
  url: `${BASE}901045f86a25f4434ed0393c4051830e7511016ff9fb5b6f`,
};

export const TABLE_QRS: QrDemo[] = [
  { id: 't01', table: 'T01', label: 'Table 01', url: `${BASE}799bfaaa80c9f99f04ff44f7e6093f19f5e0e848903e676a` },
  { id: 't02', table: 'T02', label: 'Table 02', url: `${BASE}757102f47f60dc4650ec1b94e8e05bba2b8d00affac179b7` },
  { id: 't03', table: 'T03', label: 'Table 03', url: `${BASE}0ce0364109d63b309e868eb416ca9d0c7f03fb0d09d1e267` },
  { id: 't04', table: 'T04', label: 'Table 04', url: `${BASE}f032eaade00daad414eabeecedfb73bc2828e949d8b26a97` },
];

export const BROCHURE_PDF = '/zaytable-brochure.pdf?v=8';

/**
 * The demo's server sleeps when idle (free hosting) and takes up to a minute to wake.
 * Called when a visitor heads towards the QR codes, so the demo is awake before they scan.
 */
let woken = false;
export function wakeDemo() {
  if (woken || typeof fetch === 'undefined') return;
  woken = true;
  fetch('https://restaurant-qr-automation.onrender.com/api/restaurant', { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
}

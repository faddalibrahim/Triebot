// Renders the logo PNGs in public/ from lib/brand-art.ts (Node 23.6+ for the TypeScript import).
//   node tools/build-logo.mjs
// public/logo-mark.svg is a copy of app/icon.svg (hand-drawn, no font needed).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement as h } from 'react';
import { ImageResponse } from 'next/dist/compiled/@vercel/og/index.node.js';
import { logoMark, wordmark, brandFonts } from '../lib/brand-art.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const fonts = await brandFonts(fs.readFile, path.join(root, 'assets/fonts'));

async function render(file, element, width, height) {
  const res = new ImageResponse(h('div', { style: { display: 'flex', fontFamily: 'Google Sans' } }, element), { width, height, fonts });
  await fs.writeFile(path.join(root, 'public', file), Buffer.from(await res.arrayBuffer()));
  console.log('wrote public/' + file);
}

await render('logo-mark-512.png', logoMark(512), 512, 512);
await render('logo-mark-192.png', logoMark(192), 192, 192);
// Transparent wordmarks: white text for dark backgrounds, near-black text for light ones.
await render('logo-on-dark.png', h('div', { style: { display: 'flex', padding: 24 } }, wordmark(112)), 480, 160);
await render('logo-on-light.png', h('div', { style: { display: 'flex', padding: 24 } }, wordmark(112, '#181A20')), 480, 160);

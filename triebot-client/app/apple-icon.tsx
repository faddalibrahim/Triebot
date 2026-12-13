import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { logoMark, brandFonts, BRAND } from '@/lib/brand-art';
import { createElement as h } from 'react';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// iOS rounds the corners itself, so the mark sits on a full square.
export default async function AppleIcon() {
  return new ImageResponse(
    h('div', { style: { display: 'flex', width: '100%', height: '100%', background: BRAND.bg, fontFamily: 'Google Sans' } }, logoMark(180, false)),
    { ...size, fonts: await brandFonts(readFile, join(process.cwd(), 'assets/fonts')) },
  );
}

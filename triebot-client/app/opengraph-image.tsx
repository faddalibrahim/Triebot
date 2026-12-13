import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ogCard, brandFonts } from '@/lib/brand-art';

export const alt = 'Triebot: Don’t finish the word. The word game Ghost, against a bot that almost never loses.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return new ImageResponse(ogCard(), { ...size, fonts: await brandFonts(readFile, join(process.cwd(), 'assets/fonts')) });
}

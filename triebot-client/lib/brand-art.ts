// Triebot's logo and share-card artwork, drawn once and rendered by next/og:
// app/opengraph-image, app/twitter-image, app/apple-icon and tools/build-logo.mjs.
// Plain createElement (no JSX) so the Node build script can import it too.
import { createElement as h, type ReactElement } from 'react';

export const BRAND = {
  bg: '#181A20',
  cyan: '#00D1FF',
  purple: '#7C61FF',
  playerTile: '#0f2a33',
  botTile: '#221d3f',
  muted: '#a1a1aa',
} as const;

type Tone = 'player' | 'bot' | 'slot';

/** One letter tile, the same shape as the in-game LetterTile. */
export function tile(letter: string, tone: Tone, w: number): ReactElement {
  const hgt = Math.round(w * 1.15);
  const color = tone === 'bot' ? BRAND.purple : BRAND.cyan;
  const filled = tone !== 'slot';
  return h(
    'div',
    {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: w,
        height: hgt,
        borderRadius: Math.round(w * 0.18),
        background: filled ? (tone === 'bot' ? BRAND.botTile : BRAND.playerTile) : 'transparent',
        border: `${Math.max(2, Math.round(w * 0.03))}px ${filled ? 'solid' : 'dashed'} ${tone === 'bot' || tone === 'slot' ? 'rgba(124,97,255,0.55)' : 'rgba(0,209,255,0.45)'}`,
        boxShadow: filled ? `0 ${Math.round(w * 0.07)}px 0 0 rgba(0,0,0,0.45)` : 'none',
        color: tone === 'slot' ? 'rgba(124,97,255,0.8)' : color,
        fontSize: Math.round(w * 0.66),
        fontWeight: 700,
        lineHeight: 1,
      },
    },
    letter,
  );
}

/** The mark: your tile (T) and Triebot's tile (B). Square, on the app background. */
export function logoMark(size: number, withBackground = true): ReactElement {
  const w = Math.round(size * 0.38);
  return h(
    'div',
    {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Math.round(size * 0.04),
        width: size,
        height: size,
        paddingBottom: Math.round(size * 0.03),
        background: withBackground ? BRAND.bg : 'transparent',
        borderRadius: withBackground ? Math.round(size * 0.22) : 0,
      },
    },
    tile('T', 'player', w),
    tile('B', 'bot', w),
  );
}

/** The wordmark: the two tiles and "Triebot". */
export function wordmark(height: number, textColor = 'white'): ReactElement {
  const w = Math.round(height * 0.62);
  return h(
    'div',
    { style: { display: 'flex', alignItems: 'center', gap: Math.round(height * 0.28), height } },
    h('div', { style: { display: 'flex', gap: Math.round(height * 0.06) } }, tile('T', 'player', w), tile('B', 'bot', w)),
    h('div', { style: { display: 'flex', color: textColor, fontSize: Math.round(height * 0.62), fontWeight: 700, letterSpacing: -1 } }, 'Triebot'),
  );
}

/** The 1200x630 share card. */
export function ogCard(): ReactElement {
  return h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '64px 72px',
        background: BRAND.bg,
        backgroundImage:
          'radial-gradient(circle at 85% 20%, rgba(124,97,255,0.22), transparent 45%), radial-gradient(circle at 10% 90%, rgba(0,209,255,0.12), transparent 40%)',
        color: 'white',
        fontFamily: 'Google Sans',
      },
    },
    h(
      'div',
      { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      wordmark(64),
      // Call to action: where to play, as a button-like pill.
      h(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            padding: '16px 28px',
            borderRadius: 18,
            background: BRAND.purple,
            boxShadow: '0 6px 0 0 rgba(0,0,0,0.4)',
            fontSize: 28,
            fontWeight: 700,
            color: 'white',
          },
        },
        'Play free at triebot.faddal.dev  →',
      ),
    ),
    h(
      'div',
      { style: { display: 'flex', flexDirection: 'column' } },
      h('div', { style: { display: 'flex', fontSize: 104, fontWeight: 700, letterSpacing: -3, lineHeight: 1 } }, 'Don’t finish the word.'),
      h(
        'div',
        { style: { display: 'flex', marginTop: 22, fontSize: 34, fontWeight: 500, color: BRAND.muted } },
        'The word game Ghost, against a bot that almost never loses.',
      ),
    ),
    h(
      'div',
      { style: { display: 'flex', alignItems: 'flex-end', gap: 18 } },
      tile('G', 'player', 104),
      tile('H', 'bot', 104),
      tile('O', 'player', 104),
      tile('S', 'bot', 104),
      tile('T', 'slot', 104),
      h('div', { style: { display: 'flex', marginLeft: 22, marginBottom: 14, fontSize: 28, fontWeight: 500, color: BRAND.muted } }, 'Whoever adds the T loses.'),
    ),
  );
}

/** Font files for next/og, read from assets/fonts (subset Google Sans, OFL). */
export async function brandFonts(readFile: (p: string) => Promise<Buffer>, dir: string) {
  const [medium, bold] = await Promise.all([readFile(`${dir}/google-sans-500.ttf`), readFile(`${dir}/google-sans-700.ttf`)]);
  return [
    { name: 'Google Sans', data: medium, weight: 500 as const, style: 'normal' as const },
    { name: 'Google Sans', data: bold, weight: 700 as const, style: 'normal' as const },
  ];
}

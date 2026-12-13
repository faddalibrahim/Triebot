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

/**
 * One letter tile, the same shape as the in-game LetterTile.
 * `strong` gives a brighter border and a solid bottom edge, for artwork that is viewed small (share card).
 */
export function tile(letter: string, tone: Tone, w: number, { strong = false } = {}): ReactElement {
  const hgt = Math.round(w * 1.15);
  const color = tone === 'bot' ? BRAND.purple : BRAND.cyan;
  const filled = tone !== 'slot';
  const borderWidth = strong ? Math.round(w * 0.035) : Math.max(2, Math.round(w * 0.03));
  const borderColor = strong
    ? tone === 'bot' ? 'rgba(124,97,255,0.8)' : 'rgba(0,209,255,0.75)'
    : tone === 'bot' || tone === 'slot' ? 'rgba(124,97,255,0.55)' : 'rgba(0,209,255,0.45)';
  const edge = strong ? '#0b0c10' : 'rgba(0,0,0,0.45)';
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
        border: `${borderWidth}px ${filled ? 'solid' : 'dashed'} ${borderColor}`,
        boxShadow: filled ? `0 ${Math.round(w * 0.07)}px 0 0 ${edge}` : 'none',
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

/**
 * The 1200x630 share card: the headline acts out its own line. "Don't finish / the W O R D", with the
 * last tile (D, yours) lifted and tilted, not yet placed. Tiles alternate Triebot and you, so the D is
 * the player's: placing it would complete WORD.
 */
export function ogCard(): ReactElement {
  const headline = { display: 'flex', fontSize: 128, fontWeight: 700, color: 'white', letterSpacing: -3.5, lineHeight: 1 } as const;
  const t = (letter: string, tone: Tone) => tile(letter, tone, 120, { strong: true });
  return h(
    'div',
    {
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: 1200,
        height: 630,
        paddingTop: 64,
        background: BRAND.bg,
        backgroundImage:
          'radial-gradient(circle at 50% 42%, rgba(124,97,255,0.22), transparent 55%), radial-gradient(circle at 50% 115%, rgba(0,209,255,0.16), transparent 45%)',
        fontFamily: 'Google Sans',
      },
    },
    wordmark(52),
    h('div', { style: { ...headline, marginTop: 40 } }, 'Don’t finish'),
    h(
      'div',
      { style: { display: 'flex', alignItems: 'center', marginTop: 32 } },
      h('div', { style: { ...headline, transform: 'translateY(-8px)' } }, 'the'),
      h(
        'div',
        { style: { display: 'flex', alignItems: 'center', gap: 16, marginLeft: 28 } },
        t('W', 'bot'),
        t('O', 'player'),
        t('R', 'bot'),
        h('div', { style: { display: 'flex', transform: 'translateY(-18px) rotate(10deg)' } }, t('D', 'player')),
      ),
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          alignItems: 'center',
          marginTop: 46,
          padding: '14px 30px',
          borderRadius: 999,
          border: '2px solid rgba(255,255,255,0.22)',
          fontSize: 30,
        },
      },
      h('div', { style: { display: 'flex', fontWeight: 700, color: 'white' } }, 'Play free'),
      // Arrow drawn as a shape: the subset fonts carry no arrow glyph.
      h(
        'svg',
        { width: 28, height: 28, viewBox: '0 0 24 24', style: { margin: '0 14px' } },
        h('path', { d: 'M4 12h15M13 6l6 6-6 6', fill: 'none', stroke: BRAND.muted, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      ),
      h('div', { style: { display: 'flex', fontWeight: 500, color: BRAND.cyan } }, 'triebot.faddal.dev'),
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

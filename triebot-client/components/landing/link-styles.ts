// Call-to-action links styled as buttons (a link is not wrapped around a <button>).
const base =
  'inline-flex items-center justify-center gap-2 h-14 px-8 rounded-xl text-lg font-bold select-none ' +
  'transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.97] ' +
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-cyan/40';

export const linkPrimary = `${base} bg-neo-purple text-white hover:bg-[#8d76ff]`;

export const linkSecondary = `${base} border border-white/15 text-white hover:bg-white/5 hover:border-white/25`;

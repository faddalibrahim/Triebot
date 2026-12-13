import Link from 'next/link';
import { Wordmark } from '@/components/brand/wordmark';

/** Top bar for the content pages (home, rules). */
export function SiteHeader({ current }: { current?: 'rules' }) {
  return (
    <header className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
      <Link href="/" aria-label="Triebot home">
        <Wordmark />
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2 text-sm font-semibold">
        <Link
          href="/rules"
          aria-current={current === 'rules' ? 'page' : undefined}
          className="h-10 px-3 inline-flex items-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 aria-[current=page]:text-white transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-cyan/35"
        >
          Rules
        </Link>
        <Link
          href="/lobby"
          className="h-10 px-4 inline-flex items-center rounded-lg bg-white/10 text-white hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-cyan/35"
        >
          Play
        </Link>
      </nav>
    </header>
  );
}

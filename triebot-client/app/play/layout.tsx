import type { Metadata } from 'next';

// A live match only exists in this browser, so there is nothing here for search engines.
export const metadata: Metadata = { title: 'Match', robots: { index: false } };

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return children;
}

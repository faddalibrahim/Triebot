import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Set up a match', alternates: { canonical: '/lobby' } };

export default function LobbyLayout({ children }: { children: React.ReactNode }) {
  return children;
}

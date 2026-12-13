import { useSyncExternalStore } from 'react';
import { useGameStore } from '@/store/use-game-store';

const subscribe = (onChange: () => void) => useGameStore.persist.onFinishHydration(onChange);
const getSnapshot = () => useGameStore.persist.hasHydrated();
const getServerSnapshot = () => false;

/** True once the saved match has been read from localStorage. Always false on the server. */
export function useStoreHydrated(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

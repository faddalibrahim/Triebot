import { useEffect, useEffectEvent } from 'react';
import { letterFromKey } from '@/lib/play-input';

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
}

/**
 * Plays a letter when the player types A–Z on a real keyboard.
 * Keys are ignored while any dialog or drawer is open, so typing never
 * reaches the board behind the rules or a round result.
 */
export function usePhysicalKeyboard(onLetter: (letter: string) => void) {
  const handle = useEffectEvent((e: KeyboardEvent) => {
    if (document.querySelector('[role="dialog"]')) return;
    const letter = letterFromKey({
      key: e.key,
      ctrlKey: e.ctrlKey,
      metaKey: e.metaKey,
      altKey: e.altKey,
      repeat: e.repeat,
      inEditableField: isEditable(e.target),
    });
    if (!letter) return;
    e.preventDefault();
    onLetter(letter);
  });

  useEffect(() => {
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);
}

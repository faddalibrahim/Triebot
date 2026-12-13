"use client"

import React, { useEffect, useState } from 'react';
import { Zap, Target, BookOpen, X, type LucideIcon } from 'lucide-react';
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
} from '@/components/ui/drawer';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RulesContent } from './rules-content';
import { cn } from '@/lib/utils';
import type { ChallengeState } from '@/lib/play-input';

const ARM_TIMEOUT_MS = 3000;

type ChallengeKind = 'bluff' | 'word';

interface ActionControlsProps {
  bluff: ChallengeState;
  word: ChallengeState;
  /** Letters on the board; a challenge armed for one fragment never fires on another. */
  fragmentLength: number;
  forfeitEnabled: boolean;
  onCallBluff: () => void;
  onCallWord: () => void;
  onForfeit: () => void;
}

const tileBase =
  "relative flex flex-col items-center justify-center px-1.5 py-3 sm:p-4 gap-1 rounded-2xl border leading-none select-none " +
  "transition-[transform,background-color,border-color,color] duration-150 ease-out " +
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-cyan/35";

const tileEnabled =
  "border-white/10 bg-white/[0.03] text-white cursor-pointer hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.97]";

const tileDisabled = "border-white/5 bg-transparent text-zinc-500 cursor-not-allowed";

interface TileContentProps {
  icon: LucideIcon;
  iconClass: string;
  label: string;
  hint: string;
  enabled: boolean;
}

function TileContent({ icon: Icon, iconClass, label, hint, enabled }: TileContentProps) {
  return (
    <>
      <Icon
        aria-hidden
        className={cn(
          "w-5 h-5 sm:w-6 sm:h-6 mb-1 transition-colors duration-150",
          enabled ? iconClass : "text-zinc-600"
        )}
      />
      <span className="font-bold text-xs sm:text-sm text-center">{label}</span>
      <span className="text-[10px] sm:text-xs text-zinc-400 text-center px-1 leading-tight min-h-[1lh]">
        {hint}
      </span>
    </>
  );
}

export const ActionControls: React.FC<ActionControlsProps> = ({
  bluff,
  word,
  fragmentLength,
  forfeitEnabled,
  onCallBluff,
  onCallWord,
  onForfeit,
}) => {
  // A challenge costs the round if wrong, so it takes two taps: arm, then confirm.
  const [armed, setArmed] = useState<{ kind: ChallengeKind; length: number } | null>(null);

  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(null), ARM_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [armed]);

  const isArmed = (kind: ChallengeKind, state: ChallengeState) =>
    state.enabled && armed?.kind === kind && armed.length === fragmentLength;

  const press = (kind: ChallengeKind, state: ChallengeState, fire: () => void) => {
    if (!state.enabled) return;
    if (isArmed(kind, state)) {
      setArmed(null);
      fire();
    } else {
      setArmed({ kind, length: fragmentLength });
    }
  };

  const challenge = (
    kind: ChallengeKind,
    state: ChallengeState,
    fire: () => void,
    icon: LucideIcon,
    label: string,
    accent: { icon: string; armed: string }
  ) => {
    const on = isArmed(kind, state);
    return (
      <button
        type="button"
        aria-disabled={!state.enabled}
        aria-pressed={on}
        onClick={() => press(kind, state, fire)}
        className={cn(tileBase, state.enabled ? tileEnabled : tileDisabled, on && accent.armed)}
      >
        <TileContent
          icon={icon}
          iconClass={accent.icon}
          label={on ? 'Tap to call' : label}
          hint={on ? 'Wrong call loses the round' : state.hint}
          enabled={state.enabled}
        />
      </button>
    );
  };

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-5">
      {challenge('bluff', bluff, onCallBluff, Zap, 'Bluff Call', {
        icon: 'text-neo-cyan',
        armed: 'border-neo-cyan bg-neo-cyan/10 hover:bg-neo-cyan/15 hover:border-neo-cyan',
      })}
      {challenge('word', word, onCallWord, Target, 'Word Call', {
        icon: 'text-neo-pink',
        armed: 'border-neo-pink bg-neo-pink/10 hover:bg-neo-pink/15 hover:border-neo-pink',
      })}

      {/* Rules Drawer */}
      <Drawer>
        <DrawerTrigger asChild>
          <button type="button" className={cn(tileBase, tileEnabled)}>
            <TileContent icon={BookOpen} iconClass="text-neo-purple" label="Rules" hint="How to play" enabled />
          </button>
        </DrawerTrigger>
        <DrawerContent className="bg-neo-bg border-white/10 text-white pb-8">
          <RulesContent />
        </DrawerContent>
      </Drawer>

      {/* Forfeit Dialog */}
      <Dialog>
        <DialogTrigger
          disabled={!forfeitEnabled}
          render={
            <button type="button" className={cn(tileBase, forfeitEnabled ? tileEnabled : tileDisabled)}>
              <TileContent icon={X} iconClass="text-neo-red" label="Forfeit" hint="Leave the match" enabled={forfeitEnabled} />
            </button>
          }
        />
        <DialogContent className="sm:max-w-md bg-neo-surface border-white/5 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold italic uppercase tracking-tight">Leave this match?</DialogTitle>
            <DialogDescription className="text-zinc-400 font-medium">
              The match ends here and you go back to the lobby.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:justify-end border-none bg-transparent pt-4">
            <DialogClose render={<Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-white/5">Keep playing</Button>} />
            <Button
              variant="destructive"
              className="bg-neo-red hover:bg-neo-red/80 text-white border-none font-black transition-transform active:scale-[0.97] uppercase tracking-widest px-8"
              onClick={onForfeit}
            >
              Forfeit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

"use client"

import React from 'react';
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

interface ActionControlsProps {
  bluff: ChallengeState;
  word: ChallengeState;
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
  forfeitEnabled,
  onCallBluff,
  onCallWord,
  onForfeit,
}) => {
  // One tap calls it. The buttons are disabled whenever a call can't make sense,
  // so a call is always a deliberate choice.
  const challenge = (state: ChallengeState, fire: () => void, icon: LucideIcon, label: string, iconClass: string) => (
    <button
      type="button"
      aria-disabled={!state.enabled}
      onClick={() => state.enabled && fire()}
      className={cn(tileBase, state.enabled ? tileEnabled : tileDisabled)}
    >
      <TileContent icon={icon} iconClass={iconClass} label={label} hint={state.hint} enabled={state.enabled} />
    </button>
  );

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-5">
      {challenge(bluff, onCallBluff, Zap, 'Bluff Call', 'text-neo-cyan')}
      {challenge(word, onCallWord, Target, 'Word Call', 'text-neo-pink')}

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

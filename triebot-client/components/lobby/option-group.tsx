import React from 'react';
import { cn } from '@/lib/utils';

export interface Option<T extends string | number> {
  value: T;
  label: React.ReactNode;
  sub?: React.ReactNode;
  disabled?: boolean;
  badge?: string;
}

type Accent = 'cyan' | 'purple';

// Applied from state (not peer-checked) so hover can never outrank the selection.
const CHECKED: Record<Accent, string> = {
  cyan: 'border-neo-cyan bg-neo-cyan/10 text-white shadow-[0_4px_0_0_rgba(0,209,255,0.25)]',
  purple: 'border-neo-purple bg-neo-purple/12 text-white shadow-[0_4px_0_0_rgba(124,97,255,0.3)]',
};

interface OptionGroupProps<T extends string | number> {
  legend: string;
  /** Short line under the legend; often reflects the current choice. */
  hint?: React.ReactNode;
  name: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  accent?: Accent;
  /** Grid classes for the option tiles. */
  columns?: string;
  tileClassName?: string;
}

/**
 * A row of tile-shaped choices built on native radio buttons, so arrow keys,
 * focus and screen readers work without extra code.
 */
export function OptionGroup<T extends string | number>({
  legend,
  hint,
  name,
  value,
  options,
  onChange,
  accent = 'cyan',
  columns = 'grid-cols-3',
  tileClassName,
}: OptionGroupProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-bold text-white">{legend}</legend>
      {hint && <p className="mt-1 text-sm text-zinc-400 min-h-[1lh]" aria-live="polite">{hint}</p>}
      <div className={cn('mt-4 grid gap-2.5', columns)}>
        {options.map((o) => (
          <label key={String(o.value)} className={cn('relative', o.disabled ? 'cursor-not-allowed' : 'cursor-pointer')}>
            <input
              type="radio"
              name={name}
              value={String(o.value)}
              checked={value === o.value}
              disabled={o.disabled}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span
              className={cn(
                'flex h-full flex-col items-center justify-center gap-1 rounded-xl border px-3 py-3 text-center select-none',
                'transition-[border-color,background-color,color,box-shadow,transform] duration-150 ease-out',
                'peer-focus-visible:ring-4 peer-focus-visible:ring-neo-cyan/35',
                o.disabled
                  ? 'border-dashed border-white/10 text-zinc-500'
                  : value === o.value
                    ? cn(CHECKED[accent], 'active:scale-[0.97]')
                    : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:bg-white/[0.06] active:scale-[0.97]',
                tileClassName
              )}
            >
              {o.label}
              {o.sub && <span className="text-xs font-medium text-zinc-400">{o.sub}</span>}
            </span>
            {o.badge && (
              <span className="absolute -top-2 right-2 rounded-full border border-white/10 bg-neo-bg px-1.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-zinc-400">
                {o.badge}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

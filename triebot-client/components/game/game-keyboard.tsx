import React from 'react';

interface GameKeyboardProps {
  onKeyPress: (key: string) => void;
  disabled?: boolean;
}

export const GameKeyboard: React.FC<GameKeyboardProps> = ({ onKeyPress, disabled }) => {
  const rows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  return (
    <div className="w-full flex flex-col gap-1.5 sm:gap-2 max-w-2xl mx-auto" aria-label="Letters">
      {rows.map((row, rowIdx) => (
        <div key={rowIdx} className={`flex justify-center gap-1 sm:gap-2 ${
          rowIdx === 1 ? 'px-2 sm:px-6' : 
          rowIdx === 2 ? 'px-6 sm:px-14' : ''
        }`}>
          {row.map((key) => (
            <button 
              key={key} 
              disabled={disabled}
              className={`h-12 sm:h-14 md:h-16 flex-1 max-w-[44px] sm:max-w-[60px] font-bold text-lg md:text-2xl rounded-lg sm:rounded-xl border select-none
                transition-[transform,background-color,border-color,color,box-shadow] duration-100 ease-out
                focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-cyan/35
                ${disabled
                  ? 'bg-neo-surface/50 border-white/5 text-zinc-600 cursor-not-allowed'
                  : 'bg-neo-surface border-white/10 text-white shadow-[0_3px_0_0_rgba(0,0,0,0.45)] hover:border-neo-cyan/60 hover:text-neo-cyan active:translate-y-[2px] active:shadow-[0_1px_0_0_rgba(0,0,0,0.45)] cursor-pointer'
                }`}
              onClick={() => onKeyPress(key)}
            >
              {key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

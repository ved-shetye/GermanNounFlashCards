import React from 'react';

export default function GermanKeyboard({ onInsertChar }) {
  const chars = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 my-2">
      <span className="text-xs font-semibold text-slate-400 select-none mr-1">
        German keys:
      </span>
      {chars.map((char) => (
        <button
          key={char}
          type="button"
          onClick={() => onInsertChar(char)}
          className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-indigo-950/70 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-all active:scale-95 cursor-pointer shadow-2xs"
        >
          {char}
        </button>
      ))}
    </div>
  );
}

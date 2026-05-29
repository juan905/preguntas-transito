'use client';

import type { AnswerKey, OptionState } from '@/lib/quizTypes';

interface OptionButtonProps {
  optionKey: AnswerKey;
  text: string;
  state: OptionState;
  disabled: boolean;
  onClick: (key: AnswerKey) => void;
}

const stateStyles: Record<OptionState, string> = {
  idle: 'border-zinc-300 bg-white text-zinc-800 hover:border-blue-400 hover:bg-blue-50',
  selected: 'border-blue-500 bg-blue-100 text-blue-800 ring-2 ring-blue-400',
  correct: 'border-green-500 bg-green-100 text-green-800 ring-2 ring-green-400',
  incorrect: 'border-red-500 bg-red-100 text-red-800 ring-2 ring-red-400',
  'revealed-correct': 'border-green-500 bg-green-50 text-green-800 ring-2 ring-green-400',
};

export function OptionButton({ optionKey, text, state, disabled, onClick }: OptionButtonProps) {
  const isChecked = state === 'selected' || state === 'correct' || state === 'incorrect';

  return (
    <button
      role="radio"
      aria-checked={isChecked}
      aria-disabled={disabled}
      disabled={disabled}
      onClick={() => onClick(optionKey)}
      className={`flex w-full items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${stateStyles[state]} ${
        disabled && state === 'idle' ? 'cursor-default opacity-60' : ''
      }`}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
        {optionKey}
      </span>
      <span>{text}</span>
    </button>
  );
}

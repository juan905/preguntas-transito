'use client';

import { ScoreMessage } from '@/components/results/ScoreMessage';

interface ResultsScreenProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export function ResultsScreen({ score, total, onRestart }: ResultsScreenProps) {
  return (
    <div className="mx-auto max-w-lg py-12 text-center">
      <h1 className="text-2xl font-bold text-zinc-900">
        Obtuviste {score} de {total} respuestas correctas
      </h1>

      <div className="mt-8">
        <ScoreMessage score={score} total={total} />
      </div>

      <button
        onClick={onRestart}
        className="mt-10 rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Jugar de nuevo
      </button>
    </div>
  );
}

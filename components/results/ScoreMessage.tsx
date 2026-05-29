import { getScoreMessage, getScorePercentage } from '@/lib/scoreUtils';

interface ScoreMessageProps {
  score: number;
  total: number;
}

export function ScoreMessage({ score, total }: ScoreMessageProps) {
  const percentage = getScorePercentage(score, total);
  const message = getScoreMessage(score, total);

  return (
    <div className="text-center">
      <p className="text-5xl font-bold text-blue-600">
        {score}
        <span className="text-2xl text-zinc-400">/{total}</span>
      </p>
      <p className="mt-2 text-sm text-zinc-500">
        {percentage}% de respuestas correctas
      </p>
      <p className="mt-4 text-lg font-medium text-zinc-800">
        {message}
      </p>
    </div>
  );
}

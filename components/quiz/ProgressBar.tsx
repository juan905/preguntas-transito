interface ProgressBarProps {
  answeredCount: number;
  total: number;
}

export function ProgressBar({ answeredCount, total }: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  return (
    <div className="mb-6">
      <p className="mb-2 text-sm font-medium text-zinc-600">
        Pregunta {answeredCount} de {total}
      </p>
      <div
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progreso: ${percentage}% completado`}
        className="h-2 w-full rounded-full bg-zinc-200"
      >
        <div
          className="h-2 rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

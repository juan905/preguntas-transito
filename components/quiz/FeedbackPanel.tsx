interface FeedbackPanelProps {
  isCorrect: boolean;
  feedbackText: string;
  visible: boolean;
}

export function FeedbackPanel({ isCorrect, feedbackText, visible }: FeedbackPanelProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className={`overflow-hidden transition-all duration-[400ms] ease-in-out ${
        visible ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}
    >
      <div
        className={`mt-4 rounded-lg border p-4 ${
          isCorrect
            ? 'border-green-300 bg-[#f0fdf4] text-green-800'
            : 'border-red-300 bg-[#fef2f2] text-red-800'
        }`}
      >
        <p className="mb-1 text-sm font-semibold">
          {isCorrect ? '¡Correcto!' : 'Incorrecto'}
        </p>
        <p className="text-sm leading-relaxed">{feedbackText}</p>
      </div>
    </div>
  );
}

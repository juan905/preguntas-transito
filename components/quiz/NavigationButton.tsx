interface NavigationButtonProps {
  isAnswered: boolean;
  isLastQuestion: boolean;
  onClick: () => void;
}

export function NavigationButton({ isAnswered, isLastQuestion, onClick }: NavigationButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={!isAnswered}
      className={`mt-6 w-full rounded-lg px-6 py-3 text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
        isAnswered
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : 'cursor-not-allowed bg-zinc-200 text-zinc-400'
      }`}
    >
      {isLastQuestion ? 'Ver resultados' : 'Siguiente pregunta'}
    </button>
  );
}

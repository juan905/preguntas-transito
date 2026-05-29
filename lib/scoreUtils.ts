import type { AnswerKey, OptionState, Question } from '@/lib/quizTypes';

export function getScoreMessage(score: number, total: number): string {
  const percentage = getScorePercentage(score, total);

  if (percentage >= 80) {
    return '¡Excelente! Tienes un conocimiento sólido del Código Nacional de Tránsito.';
  }

  if (percentage >= 60) {
    return 'Buen trabajo, pero puedes mejorar. Revisa los artículos en los que fallaste.';
  }

  return 'Necesitas repasar el Código Nacional de Tránsito. ¡Sigue estudiando!';
}

export function getScorePercentage(score: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((score / total) * 100);
}

export function getOptionState(
  optionKey: AnswerKey,
  selectedAnswer: AnswerKey | null,
  correctAnswer: AnswerKey,
  isAnswered: boolean,
): OptionState {
  if (!isAnswered || selectedAnswer === null) {
    return 'idle';
  }

  if (optionKey === correctAnswer && optionKey === selectedAnswer) {
    return 'correct';
  }

  if (optionKey === selectedAnswer && selectedAnswer !== correctAnswer) {
    return 'incorrect';
  }

  if (optionKey === correctAnswer && selectedAnswer !== correctAnswer) {
    return 'revealed-correct';
  }

  return 'idle';
}

export function getFeedbackText(
  question: Question,
  selectedAnswer: AnswerKey,
): string {
  if (selectedAnswer === question.correctAnswer) {
    return question.argumentoLegal;
  }

  return question.retroalimentacionIncorrecta;
}

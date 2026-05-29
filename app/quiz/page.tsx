'use client';

import { useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuestions } from '@/hooks/useQuestions';
import { useQuiz } from '@/hooks/useQuiz';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { ProgressBar } from '@/components/quiz/ProgressBar';
import { QuizCard } from '@/components/quiz/QuizCard';

function QuizContent() {
  const { questions, error, isLoading } = useQuestions();
  const { state, loadQuestions, selectAnswer, nextQuestion } = useQuiz();
  const router = useRouter();

  useEffect(() => {
    if (questions.length > 0) {
      loadQuestions(questions);
    }
  }, [questions, loadQuestions]);

  const handleNextQuestion = useCallback(() => {
    const isLastQuestion = state.currentIndex >= state.questions.length - 1;

    if (isLastQuestion) {
      router.push(
        `/results?score=${state.score}&total=${state.questions.length}`,
      );
      return;
    }

    nextQuestion();
  }, [state.currentIndex, state.score, state.questions.length, router, nextQuestion]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (state.questions.length === 0) {
    return <ErrorMessage message="No se encontraron preguntas disponibles." />;
  }

  const currentQuestion = state.questions[state.currentIndex];
  const answeredCount = Math.min(state.currentIndex + 1, state.questions.length);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      <ProgressBar answeredCount={answeredCount} total={state.questions.length} />

      <QuizCard
        question={currentQuestion}
        questionNumber={state.currentIndex + 1}
        totalQuestions={state.questions.length}
        selectedAnswer={state.selectedAnswer}
        isAnswered={state.isAnswered}
        onSelectAnswer={selectAnswer}
        onNextQuestion={handleNextQuestion}
      />
    </div>
  );
}

export default function QuizPage() {
  return <QuizContent />;
}

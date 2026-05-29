'use client';

import { useEffect, useRef } from 'react';
import type { Question, AnswerKey, OptionState } from '@/lib/quizTypes';
import { getOptionState, getFeedbackText } from '@/lib/scoreUtils';
import { QuestionImage } from '@/components/quiz/QuestionImage';
import { OptionButton } from '@/components/quiz/OptionButton';
import { FeedbackPanel } from '@/components/quiz/FeedbackPanel';
import { NavigationButton } from '@/components/quiz/NavigationButton';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: AnswerKey | null;
  isAnswered: boolean;
  onSelectAnswer: (answer: AnswerKey) => void;
  onNextQuestion: () => void;
}

export function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  isAnswered,
  onSelectAnswer,
  onNextQuestion,
}: QuizCardProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [question.id]);

  const answerKeys: AnswerKey[] = ['A', 'B', 'C', 'D'];

  return (
    <section aria-label={`Pregunta ${questionNumber} de ${totalQuestions}`}>
      <QuestionImage
        src={question.imagenUrl}
        alt={`Imagen referente a la pregunta ${questionNumber}`}
        questionId={question.id}
      />

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 text-lg font-semibold leading-relaxed text-zinc-900 outline-none"
      >
        {question.enunciado}
      </h2>

      <fieldset className="mt-6 space-y-3">
        <legend className="sr-only">Opciones de respuesta</legend>

        {answerKeys.map((key) => (
          <OptionButton
            key={key}
            optionKey={key}
            text={question.opciones[key]}
            state={getOptionState(key, selectedAnswer, question.correctAnswer, isAnswered)}
            disabled={isAnswered}
            onClick={onSelectAnswer}
          />
        ))}
      </fieldset>

      <FeedbackPanel
        isCorrect={selectedAnswer === question.correctAnswer}
        feedbackText={
          isAnswered && selectedAnswer
            ? getFeedbackText(question, selectedAnswer)
            : ''
        }
        visible={isAnswered}
      />

      <NavigationButton
        isAnswered={isAnswered}
        isLastQuestion={questionNumber >= totalQuestions}
        onClick={onNextQuestion}
      />
    </section>
  );
}

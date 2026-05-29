'use client';

import { useReducer, useCallback } from 'react';
import { quizReducer, initialState } from '@/lib/quizReducer';
import type { AnswerKey, QuestionsBank } from '@/lib/quizTypes';

export function useQuiz() {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const loadQuestions = useCallback((questions: QuestionsBank) => {
    dispatch({ type: 'LOAD_QUESTIONS', questions });
  }, []);

  const selectAnswer = useCallback((answer: AnswerKey) => {
    dispatch({ type: 'SELECT_ANSWER', answer });
  }, []);

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' });
  }, []);

  const restartQuiz = useCallback(() => {
    dispatch({ type: 'RESTART_QUIZ' });
  }, []);

  return { state, loadQuestions, selectAnswer, nextQuestion, restartQuiz };
}

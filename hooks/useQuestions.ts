'use client';

import { useEffect, useState } from 'react';
import type { Question } from '@/lib/quizTypes';
import { validateAndFilterQuestions } from '@/lib/questionValidator';

interface UseQuestionsResult {
  questions: Question[];
  error: string | null;
  isLoading: boolean;
}

export function useQuestions(): UseQuestionsResult {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadQuestions() {
      try {
        const response = await fetch('/questions.json');

        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }

        const data: unknown[] = await response.json();
        const valid = validateAndFilterQuestions(data);

        if (!cancelled) {
          setQuestions(valid);
          setIsLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Error desconocido al cargar las preguntas',
          );
          setIsLoading(false);
        }
      }
    }

    loadQuestions();

    return () => {
      cancelled = true;
    };
  }, []);

  return { questions, error, isLoading };
}

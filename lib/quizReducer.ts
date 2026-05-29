import type { QuizState, QuizAction, AnswerRecord } from '@/lib/quizTypes';

export const initialState: QuizState = {
  screen: 'quiz',
  questions: [],
  error: null,
  isLoading: false,
  currentIndex: 0,
  answers: [],
  score: 0,
  selectedAnswer: null,
  isAnswered: false,
};

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'LOAD_QUESTIONS':
      return {
        ...state,
        questions: action.questions,
        isLoading: false,
        error: null,
      };

    case 'LOAD_ERROR':
      return {
        ...state,
        error: action.error,
        isLoading: false,
      };

    case 'START_QUIZ':
      return {
        ...state,
        screen: 'quiz',
      };

    case 'SELECT_ANSWER': {
      if (state.isAnswered) {
        return state;
      }

      const currentQuestion = state.questions[state.currentIndex];
      const isCorrect = action.answer === currentQuestion.correctAnswer;

      const record: AnswerRecord = {
        questionId: currentQuestion.id,
        selectedAnswer: action.answer,
        isCorrect,
      };

      return {
        ...state,
        selectedAnswer: action.answer,
        isAnswered: true,
        score: isCorrect ? state.score + 1 : state.score,
        answers: [...state.answers, record],
      };
    }

    case 'NEXT_QUESTION': {
      const isLastQuestion = state.currentIndex >= state.questions.length - 1;

      if (isLastQuestion) {
        return {
          ...state,
          screen: 'results',
          selectedAnswer: null,
          isAnswered: false,
        };
      }

      return {
        ...state,
        currentIndex: state.currentIndex + 1,
        selectedAnswer: null,
        isAnswered: false,
      };
    }

    case 'RESTART_QUIZ':
      return {
        ...state,
        screen: 'quiz',
        currentIndex: 0,
        answers: [],
        score: 0,
        selectedAnswer: null,
        isAnswered: false,
      };

    default:
      return state;
  }
}

export type AnswerKey = 'A' | 'B' | 'C' | 'D';

export type QuestionCategory =
  | 'señales_de_transito'
  | 'velocidades_permitidas'
  | 'infracciones_peatonales'
  | 'infracciones_conductores'
  | 'sanciones';

export interface Question {
  id: string;
  enunciado: string;
  opciones: Record<AnswerKey, string>;
  correctAnswer: AnswerKey;
  retroalimentacionIncorrecta: string;
  argumentoLegal: string;
  categoria: QuestionCategory;
  imagenUrl: string;
}

export type QuestionsBank = Question[];

export type QuizScreen = 'home' | 'quiz' | 'results';

export interface AnswerRecord {
  questionId: string;
  selectedAnswer: AnswerKey;
  isCorrect: boolean;
}

export interface QuizState {
  screen: QuizScreen;
  questions: QuestionsBank;
  error: string | null;
  isLoading: boolean;
  currentIndex: number;
  answers: AnswerRecord[];
  score: number;
  selectedAnswer: AnswerKey | null;
  isAnswered: boolean;
}

export type OptionState =
  | 'idle'
  | 'selected'
  | 'correct'
  | 'incorrect'
  | 'revealed-correct';

export type QuizAction =
  | { type: 'LOAD_QUESTIONS'; questions: QuestionsBank }
  | { type: 'LOAD_ERROR'; error: string }
  | { type: 'START_QUIZ' }
  | { type: 'SELECT_ANSWER'; answer: AnswerKey }
  | { type: 'NEXT_QUESTION' }
  | { type: 'RESTART_QUIZ' };

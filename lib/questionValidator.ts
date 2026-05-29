import type { Question } from '@/lib/quizTypes';

export const REQUIRED_FIELDS: (keyof Question)[] = [
  'id',
  'enunciado',
  'opciones',
  'correctAnswer',
  'retroalimentacionIncorrecta',
  'argumentoLegal',
  'categoria',
  'imagenUrl',
];

export function validateAndFilterQuestions(data: unknown[]): Question[] {
  return data.filter((item): item is Question => {
    if (!item || typeof item !== 'object') {
      return false;
    }

    const obj = item as Record<string, unknown>;
    const id = typeof obj.id === 'string' ? obj.id : 'desconocido';

    for (const field of REQUIRED_FIELDS) {
      if (obj[field] === undefined || obj[field] === null) {
        console.warn(`Pregunta ${id} omitida: campo ${field} faltante`);
        return false;
      }
    }

    return true;
  });
}

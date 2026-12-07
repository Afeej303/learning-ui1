import type { QuestionType } from '../types';

export const normalizeNumeric = (val: string): string => {
  // Handle fractions, decimals, spaces, minus signs
  let normalized = val.trim().replace(/\s+/g, '');
  
  // Basic normalization for numeric comparison
  // In a real app, we might use a math library to compare 1/2 and 0.5
  // For now, we'll follow the brief: "54", "54.0", " 54 " are equivalent.
  const num = parseFloat(normalized);
  if (!isNaN(num)) {
    return num.toString();
  }
  return normalized.toLowerCase();
};

export const gradeQuestion = (type: QuestionType, payload: any, answer: any): boolean => {
  switch (type) {
    case 'mcq':
      return answer === payload.correctIndex;
    case 'numeric':
      return normalizeNumeric(String(answer)) === normalizeNumeric(String(payload.correctAnswer));
    case 'sequence':
      // payload.correctOrder is array of IDs/indices
      if (!Array.isArray(answer) || answer.length !== payload.correctOrder.length) return false;
      return answer.every((val, i) => val === payload.correctOrder[i]);
    case 'spot-error':
      return answer === payload.correctLine;
    case 'source-evidence':
      return answer === payload.correctQuoteIndex;
    case 'sentence-build':
      if (Array.isArray(answer)) {
        return answer.join(' ') === payload.correctSentence;
      }
      return answer === payload.correctWord;
    default:
      return false;
  }
};

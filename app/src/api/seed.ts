import type { Unit } from '../types';

export const seedUnits: Unit[] = [
  {
    id: 'unit-1',
    title: 'AP Calculus AB · Unit 3: Derivatives & Chain Rule',
    mode: 'assessment',
    joinCode: '482-910',
    classId: 'class-1',
    questions: [
      {
        id: 'q-1',
        type: 'mcq',
        concept: 'Chain Rule',
        explanation: 'Differentiate the outer power 4(3x² + 1)³ and multiply by the inner derivative 6x to get 24x(3x² + 1)³.',
        payload: {
          stem: 'Find the derivative of f(x) with respect to x: f(x) = (3x² + 1)⁴',
          options: [
            { id: 'opt-1', text: '4(3x² + 1)³' },
            { id: 'opt-2', text: '24x(3x² + 1)³' },
            { id: 'opt-3', text: '12x(3x² + 1)³' },
            { id: 'opt-4', text: '4(6x)³' }
          ],
          correctOptionId: 'opt-2'
        }
      },
      {
        id: 'q-2',
        type: 'numeric',
        concept: 'Chain Rule Application',
        explanation: 'f\'(x) = 3(2x + 1)² · 2 = 6(2x + 1)². At x = 1, 6(3)² = 54.',
        payload: {
          stem: 'Evaluate the derivative f\'(x) at x = 1 for f(x) = (2x + 1)³',
          correctAnswer: 54
        }
      }
    ]
  }
];

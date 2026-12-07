import { describe, it, expect } from 'vitest';
import { gradeQuestion, normalizeNumeric } from './grader';

describe('normalizeNumeric', () => {
  it('normalizes various numeric formats', () => {
    expect(normalizeNumeric('54')).toBe('54');
    expect(normalizeNumeric('54.0')).toBe('54');
    expect(normalizeNumeric(' 54 ')).toBe('54');
    expect(normalizeNumeric('-54')).toBe('-54');
  });
});

describe('gradeQuestion', () => {
  it('grades MCQ correctly', () => {
    const payload = { correctIndex: 1 };
    expect(gradeQuestion('mcq', payload, 1)).toBe(true);
    expect(gradeQuestion('mcq', payload, 0)).toBe(false);
  });

  it('grades numeric correctly', () => {
    const payload = { correctAnswer: '54' };
    expect(gradeQuestion('numeric', payload, '54.0')).toBe(true);
    expect(gradeQuestion('numeric', payload, '55')).toBe(false);
  });

  it('grades sequence correctly', () => {
    const payload = { correctOrder: ['a', 'b', 'c'] };
    expect(gradeQuestion('sequence', payload, ['a', 'b', 'c'])).toBe(true);
    expect(gradeQuestion('sequence', payload, ['a', 'c', 'b'])).toBe(false);
  });

  it('grades spot-error correctly', () => {
    const payload = { correctLine: 2 };
    expect(gradeQuestion('spot-error', payload, 2)).toBe(true);
  });
});

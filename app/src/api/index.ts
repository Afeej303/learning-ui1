import { seedUnits } from './seed';
import type { Unit, Attempt } from '../types';

const UNITS_KEY = 'sparkunit_units';
const ATTEMPTS_KEY = 'sparkunit_attempts';

export const api = {
  getUnits: (): Unit[] => {
    const stored = localStorage.getItem(UNITS_KEY);
    return stored ? JSON.parse(stored) : seedUnits;
  },
  
  getAttempts: (studentId: string): Attempt[] => {
    const stored = localStorage.getItem(ATTEMPTS_KEY);
    const all: Attempt[] = stored ? JSON.parse(stored) : [];
    return all.filter(a => a.studentId === studentId);
  }
};

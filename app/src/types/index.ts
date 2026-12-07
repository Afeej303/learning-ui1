export type QuestionType = 'mcq' | 'numeric' | 'sequence' | 'spot-error' | 'source-evidence' | 'sentence-build';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  concept: string;
  explanation: string;
}

export interface MCQQuestion extends BaseQuestion {
  type: 'mcq';
  payload: {
    stem: string;
    options: { id: string; text: string }[];
    correctOptionId: string;
  };
}

export interface NumericQuestion extends BaseQuestion {
  type: 'numeric';
  payload: {
    stem: string;
    correctAnswer: number;
    unit?: string;
  };
}

export interface SequenceQuestion extends BaseQuestion {
  type: 'sequence';
  payload: {
    stem: string;
    steps: { id: string; text: string }[];
    correctOrder: string[];
  };
}

export interface SpotErrorQuestion extends BaseQuestion {
  type: 'spot-error';
  payload: {
    stem: string;
    lines: { id: string; text: string }[];
    errorLineId: string;
  };
}

export interface SourceEvidenceQuestion extends BaseQuestion {
  type: 'source-evidence';
  payload: {
    stem: string;
    sourceText: string;
    options: { id: string; text: string }[];
    correctOptionId: string;
  };
}

export interface SentenceBuildQuestion extends BaseQuestion {
  type: 'sentence-build';
  payload: {
    stem: string;
    words: { id: string; text: string }[];
    correctOrder: string[];
  };
}

export type Question = MCQQuestion | NumericQuestion | SequenceQuestion | SpotErrorQuestion | SourceEvidenceQuestion | SentenceBuildQuestion;

export interface Unit {
  id: string;
  title: string;
  mode: 'assessment' | 'practice';
  questions: Question[];
  joinCode?: string;
  classId: string;
}

export interface Class {
  id: string;
  name: string;
  teacherId: string;
  students: Student[];
}

export interface Student {
  id: string;
  name: string;
}

export interface Answer {
  questionId: string;
  value: any;
  flagged: boolean;
}

export interface Attempt {
  id: string;
  unitId: string;
  studentId: string;
  startedAt: string;
  submittedAt?: string;
  answers: Answer[];
}

export interface Mastery {
  studentId: string;
  concept: string;
  score: number;
}

export interface Assignment {
  id: string;
  unitId: string;
  targetStudentIds: string[];
  assignedAt: string;
}

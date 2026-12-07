import type { QuestionType } from '../types';
import { MCQRenderer } from '../components/questions/MCQRenderer';
import { NumericRenderer } from '../components/questions/NumericRenderer';
import { SequenceRenderer } from '../components/questions/SequenceRenderer';
import { SpotErrorRenderer } from '../components/questions/SpotErrorRenderer';
import { SourceEvidenceRenderer } from '../components/questions/SourceEvidenceRenderer';
import { SentenceBuildRenderer } from '../components/questions/SentenceBuildRenderer';
import { gradeQuestion } from './grader';

export const QuestionRegistry: Record<QuestionType, {
  Renderer: any;
  grade: (payload: any, answer: any) => boolean;
}> = {
  mcq: {
    Renderer: MCQRenderer,
    grade: (p, a) => gradeQuestion('mcq', p, a),
  },
  numeric: {
    Renderer: NumericRenderer,
    grade: (p, a) => gradeQuestion('numeric', p, a),
  },
  sequence: {
    Renderer: SequenceRenderer,
    grade: (p, a) => gradeQuestion('sequence', p, a),
  },
  'spot-error': {
    Renderer: SpotErrorRenderer,
    grade: (p, a) => gradeQuestion('spot-error', p, a),
  },
  'source-evidence': {
    Renderer: SourceEvidenceRenderer,
    grade: (p, a) => gradeQuestion('source-evidence', p, a),
  },
  'sentence-build': {
    Renderer: SentenceBuildRenderer,
    grade: (p, a) => gradeQuestion('sentence-build', p, a),
  },
};

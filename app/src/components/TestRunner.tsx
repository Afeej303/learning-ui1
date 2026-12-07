import React, { useState } from 'react';
import type { Question, QuestionType } from '../types';
import { QuestionRegistry } from '../engine/registry';

interface Props {
  question: Question;
  onAnswer: (answer: any) => void;
  initialAnswer?: any;
}

export const TestRunner: React.FC<Props> = ({ question, onAnswer, initialAnswer }) => {
  const [answer, setAnswer] = useState<any>(initialAnswer);
  const Renderer = QuestionRegistry[question.type as QuestionType].Renderer;

  const handleChange = (newAnswer: any) => {
    setAnswer(newAnswer);
    onAnswer(newAnswer);
  };

  return (
    <div className="flex flex-col gap-gutter-lg p-gutter-lg bg-light-surface-container-lowest rounded-lg border border-light-outline-variant">
      <div className="flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">{question.concept}</h2>
      </div>
      
      <Renderer 
        payload={question.payload}
        value={answer}
        onChange={handleChange}
      />
    </div>
  );
};

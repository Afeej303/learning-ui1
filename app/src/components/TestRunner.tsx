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
  const [isGraded, setIsGraded] = useState(false);
  const Renderer = QuestionRegistry[question.type as QuestionType].Renderer;

  const handleAnswer = (newAnswer: any) => {
    setAnswer(newAnswer);
    onAnswer(newAnswer);
  };

  const grade = () => {
    setIsGraded(true);
    // Call the registry's grade function
    const isCorrect = QuestionRegistry[question.type as QuestionType].grade(question.payload, answer);
    console.log('Is correct:', isCorrect);
    // In a real app, we'd show the animation here based on isCorrect.
  };

  return (
    <div className="flex flex-col gap-gutter-lg p-gutter-lg bg-light-surface-container-lowest rounded-lg border border-light-outline-variant">
      <div className="flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-md text-light-on-surface">{question.concept}</h2>
      </div>
      
      <Renderer 
        payload={question.payload}
        value={answer}
        onChange={handleAnswer}
        disabled={isGraded}
      />
      
      {!isGraded && (
        <button onClick={grade} className="px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg">
          Check Answer
        </button>
      )}
    </div>
  );
};

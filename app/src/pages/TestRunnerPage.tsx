import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { TestRunner } from '../components/TestRunner';

export const TestRunnerPage: React.FC = () => {
  const { unitId } = useParams();
  const navigate = useNavigate();
  const unit = api.getUnits().find(u => u.id === unitId);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});

  if (!unit) return <div>Unit not found</div>;

  const handleAnswer = (answer: any) => {
    setAnswers(prev => ({ ...prev, [unit.questions[currentIdx].id]: answer }));
  };

  const next = () => {
    if (currentIdx < unit.questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      alert('Test finished!');
      navigate('/');
    }
  };

  return (
    <div className="p-page-margin flex flex-col gap-gutter-md">
      <TestRunner 
        question={unit.questions[currentIdx]}
        onAnswer={handleAnswer}
        initialAnswer={answers[unit.questions[currentIdx].id]}
      />
      <button 
        onClick={next}
        className="px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg"
      >
        {currentIdx < unit.questions.length - 1 ? 'Next' : 'Submit'}
      </button>
    </div>
  );
};

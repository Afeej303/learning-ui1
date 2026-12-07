import React from 'react';

interface Props {
  isCorrect?: boolean | null;
  isGraded?: boolean;
  payload: {
    steps: { id: string; content: string }[];
  };
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}

export const SequenceRenderer: React.FC<Props> = ({ payload, value, onChange, disabled }) => {
  const toggleStep = (id: string) => {
    if (disabled) return;
    if (value.includes(id)) {
      onChange(value.filter(v => v !== id));
    } else {
      onChange([...value, id]);
    }
  };

  const undo = () => {
    if (disabled || value.length === 0) return;
    onChange(value.slice(0, -1));
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-sm text-light-primary">Your Sequence</span>
          {!disabled && value.length > 0 && (
            <button onClick={undo} className="text-label-sm text-light-on-surface-variant hover:text-light-error">Undo last</button>
          )}
        </div>
        <div className="min-h-[120px] p-gutter-md rounded-md border-2 border-dashed border-light-outline-variant bg-light-surface-container-low/30 flex flex-col gap-gutter-sm">
          {value.length === 0 ? (
            <span className="text-body-md text-light-on-surface-variant italic">Select steps below in order...</span>
          ) : (
            value.map((id, index) => {
              const step = payload.steps.find(s => s.id === id);
              return (
                <div key={id} className="flex items-center gap-gutter-md p-gutter-md rounded bg-light-surface-container-lowest border-2 border-light-primary animate-option-pop">
                  <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center text-label-sm font-bold">{index + 1}</span>
                  <code className="text-mono-md text-light-on-surface">{step?.content}</code>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter-sm">
        {payload.steps.map((step) => (
          <button
            key={step.id}
            onClick={() => toggleStep(step.id)}
            disabled={disabled || value.includes(step.id)}
            className={`
              w-full text-left p-gutter-md rounded border-2 border-b-4 font-mono text-mono-md transition-all
              ${value.includes(step.id) 
                ? 'opacity-40 grayscale cursor-not-allowed border-light-outline-variant bg-light-surface-container-high' 
                : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary hover:-translate-y-0.5 active:translate-y-0.5'}
            `}
          >
            {step.content}
          </button>
        ))}
      </div>
    </div>
  );
};

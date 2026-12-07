import React from 'react';

interface Props {
  isCorrect?: boolean | null;
  isGraded?: boolean;
  isCorrect?: boolean | null;
  isGraded?: boolean;
  payload: {
    lines: string[];
  };
  value: number | null;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export const SpotErrorRenderer: React.FC<Props> = ({ payload, value, onChange, disabled }) => {
  return (
    <div className="flex flex-col border-2 border-light-outline-variant rounded-lg overflow-hidden bg-light-surface-container-low font-mono">
      {payload.lines.map((line, index) => (
        <button
          key={index}
          onClick={() => !disabled && onChange(index)}
          disabled={disabled}
          className={`
            w-full text-left flex gap-gutter-lg px-gutter-lg py-3 transition-colors
            ${value === index 
              ? 'bg-light-primary text-light-on-primary ring-2 ring-inset ring-light-primary' 
              : 'hover:bg-light-surface-container-high text-light-on-surface'}
            ${index > 0 ? 'border-t border-light-outline-variant/30' : ''}
            ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          <span className={`w-8 shrink-0 text-right ${value === index ? 'text-light-on-primary/60' : 'text-light-on-surface-variant'}`}>{index + 1}</span>
          <span className="flex-1 whitespace-pre-wrap">{line}</span>
        </button>
      ))}
    </div>
  );
};

import React from 'react';

interface Props {
  payload: {
    options: string[];
  };
  value: number | null;
  onChange: (value: number) => void;
  disabled?: boolean;
  isCorrect?: boolean | null;
  isGraded?: boolean;
}

export const MCQRenderer: React.FC<Props> = ({ payload, value, onChange, disabled, isCorrect, isGraded }) => {
  return (
    <div className="flex flex-col gap-gutter-md">
      {payload.options.map((option, index) => (
        <button
          key={index}
          onClick={() => !disabled && onChange(index)}
          disabled={disabled}
          className={`
            w-full text-left p-gutter-lg rounded-lg border-2 border-b-4 transition-all
            ${value === index 
              ? 'border-light-primary bg-light-surface-container-low ring-2 ring-light-primary' 
              : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'}
            ${isGraded && value === index && isCorrect ? 'animate-correct border-success' : ''}
            ${isGraded && value === index && !isCorrect ? 'animate-wrong border-light-error' : ''}
            ${disabled ? 'cursor-not-allowed opacity-80' : 'cursor-pointer active:scale-[0.98]'}
          `}
        >
          <div className="flex items-center gap-gutter-md">
            <span className={`
              w-8 h-8 flex items-center justify-center rounded-full font-label text-label-lg
              ${value === index ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface-variant'}
            `}>
              {String.fromCharCode(65 + index)}
            </span>
            <span className="font-body text-body-lg text-light-on-surface">{option}</span>
          </div>
        </button>
      ))}
    </div>
  );
};

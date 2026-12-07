import React from 'react';

interface Props {
  payload: {
    options: string[];
  };
  value: number | null;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export const MCQRenderer: React.FC<Props> = ({ payload, value, onChange, disabled }) => {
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
            ${disabled ? 'cursor-not-allowed opacity-80' : 'cursor-pointer active:scale-[0.98]'}
          `}
        >
          <div className="flex items-center gap-gutter-md">
            <span className={`
              w-8 h-8 rounded-full flex items-center justify-center font-title text-title-md shrink-0
              ${value === index ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container text-light-on-surface'}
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

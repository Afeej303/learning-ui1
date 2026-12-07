import React from 'react';

interface Props {
  isCorrect?: boolean | null;
  isGraded?: boolean;
  payload: {
    sentenceTemplate: string; // e.g. "Cuando era niño, {blank} al parque los domingos."
    options: string[];
  };
  value: string | null;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const SentenceBuildRenderer: React.FC<Props> = ({ payload, value, onChange, disabled }) => {
  const parts = payload.sentenceTemplate.split('{blank}');

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="min-h-[64px] p-gutter-lg rounded-md border-2 border-dashed border-light-outline-variant bg-light-surface-container-low/40 flex items-center gap-gutter-sm flex-wrap text-body-lg text-light-on-surface">
        {parts[0]}
        <span className={`
          px-4 py-1.5 rounded border-2 font-title text-title-md transition-all
          ${value ? 'bg-light-surface-container-lowest border-light-primary text-light-primary animate-option-pop' : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant'}
        `}>
          {value || '___'}
        </span>
        {parts[1]}
      </div>

      <div className="flex items-center gap-gutter-sm flex-wrap">
        {payload.options.map((word) => (
          <button
            key={word}
            onClick={() => !disabled && onChange(word)}
            disabled={disabled}
            className={`
              px-4 py-2.5 rounded bg-light-surface-container-lowest border-2 border-b-4 font-title text-title-md transition-all
              ${value === word 
                ? 'border-light-primary bg-light-surface-variant ring-2 ring-light-primary' 
                : 'border-light-outline-variant text-light-on-surface hover:border-light-primary hover:-translate-y-0.5 active:translate-y-0.5'}
              ${disabled ? 'cursor-not-allowed opacity-80' : 'cursor-pointer'}
            `}
          >
            {word}
          </button>
        ))}
      </div>
    </div>
  );
};

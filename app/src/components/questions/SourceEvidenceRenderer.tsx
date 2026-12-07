import React from 'react';

interface Props {
  isCorrect?: boolean | null;
  isGraded?: boolean;
  payload: {
    sourceTitle: string;
    sourceMetadata: string;
    quotes: string[];
  };
  value: number | null;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export const SourceEvidenceRenderer: React.FC<Props> = ({ payload, value, onChange, disabled }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
      <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-lg border-2 border-light-outline-variant bg-light-surface-container-lowest">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">{payload.sourceMetadata}</span>
          <span className="font-label text-label-sm text-light-on-surface-variant">{payload.sourceTitle}</span>
        </div>
        <div className="flex flex-col gap-gutter-sm font-body text-body-lg text-light-on-surface leading-relaxed">
          {payload.quotes.map((quote, index) => (
            <button
              key={index}
              onClick={() => !disabled && onChange(index)}
              disabled={disabled}
              className={`
                text-left p-gutter-md rounded-md border-2 transition-all
                ${value === index 
                  ? 'border-light-primary bg-light-surface-variant' 
                  : 'border-light-outline-variant bg-light-surface-container-low/50 hover:border-light-primary'}
                ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              "{quote}"
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-gutter-md">
        <div className="font-label text-label-sm text-light-secondary">Selected Evidence</div>
        <div className={`
          p-gutter-md rounded-md border-2 min-h-[100px] flex items-center justify-center text-center
          ${value !== null ? 'border-solid border-light-primary bg-light-surface-container-lowest' : 'border-dashed border-light-outline-variant bg-light-surface-container-low/40'}
        `}>
          {value !== null ? (
            <p className="font-body text-body-md text-light-on-surface">"{payload.quotes[value]}"</p>
          ) : (
            <p className="font-body text-body-md text-light-on-surface-variant italic">Click a quote on the left to cite as evidence...</p>
          )}
        </div>
      </div>
    </div>
  );
};

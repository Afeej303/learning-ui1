import React from 'react';

interface Props {
  isCorrect?: boolean | null;
  isGraded?: boolean;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const NumericRenderer: React.FC<Props> = ({ value, onChange, disabled }) => {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <label className="font-label text-label-md text-light-on-surface-variant">Your answer</label>
      <input
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="Enter numeric value..."
        className="w-full max-w-xs px-gutter-lg py-3 rounded border-2 border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 disabled:bg-light-surface-container-high disabled:cursor-not-allowed"
      />
    </div>
  );
};

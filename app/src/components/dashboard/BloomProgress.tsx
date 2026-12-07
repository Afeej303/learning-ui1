import React, { useState } from 'react';

const bloomData: Record<string, { scores: number[]; insight: string }> = {
  all: {
    scores: [94, 88, 79, 64, 72],
    insight: 'Your strongest skill is recall (94%), while Analyze (64%) is your biggest score booster—practice multi-step chain rule breakdowns and primary-source evidence matching.'
  },
  math: {
    scores: [92, 85, 76, 60, 68],
    insight: 'AP Calculus AB: Strong on derivative rules (92%). Focus on Analyze (60%) by sequencing multi-step Chain Rule problems.'
  },
  history: {
    scores: [96, 90, 82, 78, 80],
    insight: 'World History: Great balance across levels. Keep citing primary-source quotes directly to push Analyze above 85%.'
  },
  languages: {
    scores: [90, 82, 70, 56, 62],
    insight: 'Spanish III: Vocabulary recall is high (90%), while applying Preterite vs. Imperfect in context (56%) needs a quick 10-minute drill.'
  },
  biology: {
    scores: [98, 95, 90, 86, 88],
    insight: 'AP Biology: Mastered across all Bloom’s levels! Try a timed mixed review next week to keep Cellular Respiration fresh.'
  }
};

const levels = ['1. Remember', '2. Understand', '3. Apply', '4. Analyze', '5. Evaluate'];
const subjects = [
  { id: 'all', label: 'All subjects' },
  { id: 'math', label: 'Mathematics' },
  { id: 'history', label: 'History' },
  { id: 'languages', label: 'Languages' },
  { id: 'biology', label: 'Biology' },
];

export const BloomProgress: React.FC = () => {
  const [activeSubject, setActiveSubject] = useState('all');
  const currentData = bloomData[activeSubject] || bloomData.all;

  return (
    <article className="lg:col-span-7 h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h3 className="font-headline text-headline-md text-light-on-surface">Learning levels by Bloom&apos;s taxonomy</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">Filter by subject to spot which thinking skills need practice.</p>
        </div>
      </div>

      <div className="flex items-center gap-gutter-sm flex-wrap" role="tablist" aria-label="Filter Bloom's levels by subject">
        {subjects.map((sub) => (
          <button
            key={sub.id}
            type="button"
            role="tab"
            aria-selected={activeSubject === sub.id}
            onClick={() => setActiveSubject(sub.id)}
            className={`subject-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
              activeSubject === sub.id
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-variant text-light-on-surface-variant hover:bg-light-surface-container-high'
            }`}
          >
            {sub.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-gutter-md">
        {levels.map((level, idx) => {
          const pct = currentData.scores[idx];
          const isFocus = pct < 70;
          return (
            <div key={level} className="bloom-row flex flex-col gap-1.5" data-level={level}>
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">{level}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${isFocus ? 'bg-accent-sun text-on-accent-sun' : 'bg-success-container text-on-success-container'}`}>
                    {isFocus ? 'Focus area' : 'On track'}
                  </span>
                </div>
                <span className={`bloom-pct font-mono text-mono-md ${isFocus ? 'text-light-secondary' : 'text-light-on-surface'} tabular-nums`}>{pct}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
                <div className={`bloom-bar h-full rounded-full ${isFocus ? 'bg-light-secondary-container' : 'bg-success'}`} style={{ width: `${pct}%` }}></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-md">
        <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0 mt-0.5">lightbulb</span>
        <p className="font-body text-body-md text-light-on-surface">{currentData.insight}</p>
      </div>
    </article>
  );
};

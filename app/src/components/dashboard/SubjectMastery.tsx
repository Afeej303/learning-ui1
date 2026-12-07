import React from 'react';

const subjects = [
  { name: 'AP Calculus AB · Unit 3', meta: 'Due today · Focus: Chain Rule', score: '75%', status: 'Test ready', icon: 'functions', color: 'bg-light-surface-container-low text-light-primary' },
  { name: 'World History · Industrial Revolution', meta: 'Strong in source evidence', score: '84%', status: 'On track', icon: 'history_edu', color: 'bg-accent-sun text-on-accent-sun' },
  { name: 'Spanish III · Preterite vs. Imperfect', meta: 'Needs practice: Habitual past', score: '68%', status: 'Review gaps', icon: 'translate', color: 'bg-success-container text-on-success-container' },
  { name: 'AP Biology · Cellular Respiration', meta: 'Unit mastered · 100% lab check', score: '92%', status: 'Mastered', icon: 'biotech', color: 'bg-light-surface-variant text-light-on-surface-variant' },
];

export const SubjectMastery: React.FC = () => {
  return (
    <article className="lg:col-span-7 h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-md">
        <h3 className="font-headline text-headline-md text-light-on-surface">Subject mastery &amp; readiness</h3>
        <span className="font-label text-label-sm text-light-on-surface-variant">Updated today</span>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        {subjects.map((s, i) => (
          <div key={i} className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-gutter-md flex-wrap">
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className={`inline-flex items-center justify-center w-9 h-9 rounded ${s.color} shrink-0`}>
                <span className="material-symbols-outlined text-title-md">{s.icon}</span>
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface">{s.name}</p>
                <p className="font-label text-label-sm text-light-on-surface-variant">{s.meta}</p>
              </div>
            </div>
            <div className="flex items-center gap-gutter-md">
              <span className="font-mono text-mono-md text-light-on-surface tabular-nums">{s.score}</span>
              <span className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">{s.status}</span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
};

import React, { useState } from 'react';

export const AnalyticsSection: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState('All subjects');
  const subjects = ['All subjects', 'Mathematics', 'History', 'Languages', 'Biology'];
  const levels = [
    { name: 'Remember', score: 94 },
    { name: 'Understand', score: 88 },
    { name: 'Apply', score: 79 },
    { name: 'Analyze', score: 64 },
    { name: 'Evaluate', score: 72 },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
      <article className="lg:col-span-7 h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div>
          <h3 className="font-headline text-headline-md text-light-on-surface">Learning levels by Bloom&apos;s taxonomy</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">Filter by subject to spot which thinking skills need practice.</p>
        </div>
        <div className="flex items-center gap-gutter-sm flex-wrap" role="tablist" aria-label="Filter by subject">
          {subjects.map(subject => (
            <button key={subject} role="tab" aria-selected={selectedSubject === subject} onClick={() => setSelectedSubject(subject)} className={`min-h-[44px] px-gutter-md rounded-full font-label text-label-md ${selectedSubject === subject ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-variant text-light-on-surface-variant'}`}>
              {subject}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-gutter-md">
          {levels.map(level => (
            <div key={level.name}>
              <div className="flex justify-between mb-1"><span>{level.name}</span><span>{level.score}%</span></div>
              <div className="w-full h-3 bg-light-surface-container-high rounded-full"><div className="h-3 bg-light-primary rounded-full" style={{ width: `${level.score}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
          <p className="font-body text-body-md">Your strongest skill is recall (94%), while Analyze (64%) is your biggest score booster.</p>
        </div>
      </article>

      <article className="lg:col-span-5 h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div>
          <h3 className="font-headline text-headline-md text-light-on-surface">Weekly practice rhythm</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">Your study activity this week.</p>
        </div>
        <div className="grid grid-cols-7 gap-gutter-sm items-end h-48 border-b border-light-outline-variant">
          {[30, 42, 25, 54, 38, 46, 25].map((mins, i) => (
            <div key={i} className="flex flex-col items-center gap-2 h-full justify-end">
              <div className="w-full max-w-8 bg-light-primary rounded-t" style={{ height: `${mins * 1.5}%` }} />
              <span className="text-label-sm">{'MTWTFSS'[i]}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-gutter-md">
          <div className="p-gutter-md border border-light-outline-variant rounded-md"><p>Questions</p><strong>120</strong></div>
          <div className="p-gutter-md border border-light-outline-variant rounded-md"><p>Hint-free</p><strong>82%</strong></div>
        </div>
      </article>
    </section>
  );
};

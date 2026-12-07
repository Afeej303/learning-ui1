import React from 'react';

export const DashboardHeader: React.FC = () => {
  return (
    <header className="relative z-10 w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg flex-wrap">
        <div className="flex items-center gap-gutter-md">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary shrink-0">
            <span className="material-symbols-outlined text-title-lg">bolt</span>
          </div>
          <div>
            <p className="font-label text-label-sm text-light-on-surface-variant">SparkUnit · Grade 11</p>
            <h1 className="font-title text-title-md text-light-on-surface">Welcome back, Nia</h1>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm flex-wrap">
          <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md">
            <span className="material-symbols-outlined text-label-lg text-light-secondary">local_fire_department</span>
            <span className="tabular-nums">5 day streak</span>
          </div>
          <div className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-md tabular-nums">
            <span className="material-symbols-outlined text-label-lg">stars</span>
            <span>1,420 XP</span>
          </div>
        </div>
      </div>
    </header>
  );
};

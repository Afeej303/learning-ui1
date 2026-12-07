import React from 'react';

const stats = [
  { label: 'Overall mastery', value: '80%', sub: '+6% this week', color: 'text-success', icon: 'trending_up', bg: 'bg-success-container' },
  { label: 'Weekly study time', value: '4h 20m', sub: '1m 18s / Q', color: 'text-light-on-surface', icon: 'schedule', bg: 'bg-accent-sun' },
  { label: 'Learning level', value: 'Level 7 · Explorer', sub: '180 XP to Level 8', color: 'text-light-primary', icon: 'military_tech', bg: 'bg-light-surface-container-low' },
  { label: 'Unit tests status', value: '14 / 16', sub: '1 due today', color: 'text-light-secondary', icon: 'assignment_turned_in', bg: 'bg-light-surface-container-low' }
];

export const DashboardStats: React.FC = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
      {stats.map((stat, idx) => (
        <article key={idx} className={`h-full bg-light-surface-container-lowest border-2 ${idx === 0 ? 'border-light-primary' : 'border-light-outline-variant'} border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md`}>
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant">{stat.label}</span>
            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${stat.bg} ${stat.color} shrink-0`}>
              <span className="material-symbols-outlined text-title-md">{stat.icon}</span>
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className={`font-headline text-headline-md ${stat.color} tabular-nums`}>{stat.value}</p>
            <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">{stat.sub}</p>
          </div>
          {idx === 0 && (
            <div className="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div className="h-full rounded-full bg-light-primary" style={{ width: '88%' }}></div>
            </div>
          )}
        </article>
      ))}
    </section>
  );
};

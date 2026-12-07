import React from 'react';

export const StatusCards: React.FC = () => {
  const cards = [
    { title: 'Learning level', value: 'Level 7 · Explorer', sub: '180 XP to Level 8', icon: 'military_tech', color: 'text-light-primary' },
    { title: 'Overall mastery', value: '80%', sub: '+6% this week', icon: 'trending_up', color: 'text-success' },
    { title: 'Weekly study time', value: '4h 20m', sub: '84% accuracy', icon: 'schedule', color: 'text-accent-sun' },
    { title: 'Unit tests status', value: '14 / 16', sub: '1 due today', icon: 'assignment_turned_in', color: 'text-light-secondary' },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
      {cards.map((card, i) => (
        <article key={i} className="h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant">{card.title}</span>
            <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low ${card.color}`}>
              <span className="material-symbols-outlined text-title-md">{card.icon}</span>
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-headline text-headline-md text-light-on-surface tabular-nums">{card.value}</p>
            <p className="font-label text-label-sm text-light-on-surface-variant">{card.sub}</p>
          </div>
        </article>
      ))}
    </section>
  );
};

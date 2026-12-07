import React, { useState } from 'react';

const days = [
  { day: 'Mon', mins: 30, qs: 14, acc: '79%', height: 50, isPrimary: false },
  { day: 'Tue', mins: 42, qs: 20, acc: '85%', height: 70, isPrimary: false },
  { day: 'Wed', mins: 25, qs: 12, acc: '83%', height: 42, isPrimary: false },
  { day: 'Thu', mins: 54, qs: 24, acc: '92%', height: 90, isPrimary: true },
  { day: 'Fri', mins: 38, qs: 18, acc: '86%', height: 64, isPrimary: false },
  { day: 'Sat', mins: 46, qs: 22, acc: '88%', height: 78, isSecondary: true },
  { day: 'Sun', mins: 25, qs: 10, acc: '80%', height: 44, isPrimary: false }
];

export const WeeklyRhythm: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState(days[3]); // Default Thu

  return (
    <article className="lg:col-span-5 h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg">
      <div className="flex flex-col gap-1">
        <h3 className="font-headline text-headline-md text-light-on-surface">Weekly practice rhythm</h3>
        <p className="font-body text-body-md text-light-on-surface-variant">Click any day to inspect questions solved and accuracy.</p>
      </div>

      <div className="grid grid-cols-7 gap-gutter-sm items-end h-48 pt-gutter-md border-b border-light-outline-variant pb-gutter-sm">
        {days.map((d) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setSelectedDay(d)}
            className="day-bar-btn flex flex-col items-center justify-end gap-2 h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
          >
            <div className={`w-full max-w-8 rounded-t transition-colors duration-state-change ${
              selectedDay.day === d.day ? 'bg-light-primary' : 
              d.isSecondary ? 'bg-light-secondary-container' : 'bg-light-surface-container-low group-hover:bg-light-primary'
            }`} style={{ height: `${d.height}%` }}></div>
            <span className={`font-label text-label-sm ${selectedDay.day === d.day ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>{d.day}</span>
          </button>
        ))}
      </div>

      <div className="p-gutter-md rounded-md bg-light-surface-container-low flex items-center justify-between gap-gutter-md">
        <div>
          <p className="font-title text-title-md text-light-on-surface">{selectedDay.day} · Study session</p>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">{selectedDay.mins} min · {selectedDay.qs} questions solved</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md tabular-nums">{selectedDay.acc} accuracy</span>
      </div>

      <div className="grid grid-cols-2 gap-gutter-md">
        <div className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
          <p className="font-label text-label-sm text-light-on-surface-variant">Questions this week</p>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums">120 Qs</p>
        </div>
        <div className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
          <p className="font-label text-label-sm text-light-on-surface-variant">Hint-free solves</p>
          <p className="font-headline text-headline-md text-light-primary tabular-nums">82%</p>
        </div>
      </div>
    </article>
  );
};

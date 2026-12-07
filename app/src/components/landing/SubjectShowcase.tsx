import React from 'react';

const subjects = [
  { title: 'Maths & STEM', icon: 'functions', desc: 'Equation cards, numeric solvers, step sequencers, and error spotters across Bloom\'s levels.' },
  { title: 'History & Humanities', icon: 'history_edu', desc: 'Split primary-source readers where students click passages to cite evidence directly.' },
  { title: 'World Languages', icon: 'translate', desc: 'Audio waveform prompts paired with tap-to-build sentence tiles and instant grammar hints.' },
];

export const SubjectShowcase: React.FC = () => {
  return (
    <section id="subjects" className="flex flex-col gap-gutter-md py-section">
      <div className="flex items-center justify-between gap-gutter-md flex-wrap mb-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">Tailored workspaces for every subject</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {subjects.map(s => (
          <article key={s.title} className="h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-low text-light-primary">
              <span className="material-symbols-outlined text-title-lg">{s.icon}</span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface">{s.title}</h3>
            <p className="font-body text-body-md text-light-on-surface-variant">{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

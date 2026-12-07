import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api';

export const LandingHero: React.FC = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState('482-910');
  const [joinMessage, setJoinMessage] = useState('');
  const [activePreview, setActivePreview] = useState<'student' | 'teacher'>('student');

  const joinByCode = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedCode = code.trim().toLowerCase();
    const unit = api.getUnits().find((candidate) => candidate.joinCode?.toLowerCase() === normalizedCode);

    if (!unit) {
      setJoinMessage('We couldn’t find that class code. Check it with your teacher and try again.');
      return;
    }

    navigate(`/test/${unit.id}`);
  };

  return (
    <section id="preview" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center py-section">
      <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
        <div className="inline-flex items-center gap-gutter-xs self-start px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md">
          <span className="material-symbols-outlined text-label-lg text-light-secondary" aria-hidden="true" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          <span>Adaptive unit tests · Grades 9–12 &amp; College</span>
        </div>

        <h1 className="font-display text-display-lg text-light-on-surface text-balance">
          Unit tests that show students what to learn next.
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
          Every subject adapts its test workspace to the question type—from math step-sequencers to primary-source history and audio language labs—while teachers see every concept gap in real time.
        </p>

        <form onSubmit={joinByCode} className="bg-light-surface-container-lowest border-2 border-light-primary border-b-4 rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <label htmlFor="landing-code-input" className="font-title text-title-lg text-light-on-surface">Have a class code?</label>
              <p className="font-body text-body-md text-light-on-surface-variant">Join a live unit test immediately—no setup needed.</p>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <input
                id="landing-code-input"
                type="text"
                value={code}
                onChange={(event) => {
                  setCode(event.target.value);
                  setJoinMessage('');
                }}
                aria-describedby={joinMessage ? 'landing-join-status' : undefined}
                autoComplete="off"
                className="w-36 px-gutter-md py-3 rounded border-2 border-light-outline-variant bg-light-surface-container-low font-mono text-mono-md text-light-on-surface text-center tabular-nums focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              />
              <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2">
                Join test
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">arrow_forward</span>
              </button>
            </div>
          </div>
          {joinMessage && <p id="landing-join-status" role="alert" className="font-label text-label-md text-light-error">{joinMessage}</p>}
        </form>
      </div>

      <article className="lg:col-span-5 bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
          <span className="font-label text-label-md text-light-on-surface-variant">Inside SparkUnit</span>
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-low" role="tablist" aria-label="Choose a product preview">
            {(['student', 'teacher'] as const).map((role) => (
              <button
                key={role}
                type="button"
                role="tab"
                aria-selected={activePreview === role}
                onClick={() => setActivePreview(role)}
                className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${activePreview === role ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:text-light-on-surface'}`}
              >
                {role === 'student' ? 'Student' : 'Teacher'}
              </button>
            ))}
          </div>
        </div>

        {activePreview === 'student' ? (
          <div className="flex flex-col gap-gutter-md" role="tabpanel" aria-label="Student preview">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface">Bloom’s Level 4 · Analyze</span>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-sun text-on-accent-sun font-label text-label-sm tabular-nums">5 day streak</span>
            </div>
            <div className="p-gutter-md rounded-md bg-light-surface-container-low flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-primary">AP Calculus AB · Chain Rule</span>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">d/dx (3x² + 1)⁴ = 24x(3x² + 1)³</p>
            </div>
            <div className="p-gutter-md rounded-md bg-success-container text-on-success-container flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md shrink-0 mt-0.5" aria-hidden="true" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              <p className="font-body text-body-md">Instant feedback pinpoints exact missed steps and builds your study plan.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md" role="tabpanel" aria-label="Teacher preview">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface">Class concept mastery</span>
              <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm tabular-nums">26 / 28 done</span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="p-gutter-sm rounded bg-light-surface-container-low flex items-center justify-between gap-gutter-sm"><span className="font-label text-label-md text-light-on-surface">Chain Rule · Apply</span><span className="px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-mono text-mono-md">58%</span></div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low flex items-center justify-between gap-gutter-sm"><span className="font-label text-label-md text-light-on-surface">Primary Sources · Analyze</span><span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-mono text-mono-md">84%</span></div>
              <div className="p-gutter-sm rounded bg-light-surface-container-low flex items-center justify-between gap-gutter-sm"><span className="font-label text-label-md text-light-on-surface">Habitual Past · Apply</span><span className="px-2.5 py-0.5 rounded-full bg-accent-sun text-on-accent-sun font-mono text-mono-md">68%</span></div>
            </div>
          </div>
        )}
      </article>
    </section>
  );
};

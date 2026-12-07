import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { BloomProgress } from '../components/dashboard/BloomProgress';
import { WeeklyRhythm } from '../components/dashboard/WeeklyRhythm';
import { SubjectMastery } from '../components/dashboard/SubjectMastery';

export const StudentDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface antialiased flex flex-col">
      <header className="w-full border-b border-light-outline-variant bg-light-surface-container-lowest sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg flex-wrap">
          <div className="flex items-center gap-gutter-md">
            <Link to="/" className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface shrink-0">
              <span className="material-symbols-outlined text-title-lg">arrow_back</span>
            </Link>
            <div className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary shrink-0">
              <span className="material-symbols-outlined text-title-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            </div>
            <div>
              <p className="font-label text-label-sm text-light-on-surface-variant">SparkUnit · Grade 11</p>
              <h1 className="font-title text-title-md text-light-on-surface">Welcome back, Nia</h1>
            </div>
          </div>
          <div className="flex items-center gap-gutter-sm flex-wrap">
            <div className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-accent-sun text-on-accent-sun border border-light-secondary border-b-2 font-label text-label-md">
              <span className="material-symbols-outlined text-label-lg text-light-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              <span className="tabular-nums">5 day streak</span>
            </div>
            <Link to="/student-home" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low">
              All subjects
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">Your learning status &amp; analytics</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">Track your mastery across Bloom&apos;s thinking levels, weekly focus, and unit readiness.</p>
          </div>
          <Link to="/test/unit-1" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container shrink-0">
            Start Unit 3 check
            <span className="material-symbols-outlined text-label-lg">arrow_forward</span>
          </Link>
        </section>

        <DashboardStats />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <BloomProgress />
          <WeeklyRhythm />
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <SubjectMastery />
          <article className="lg:col-span-5 h-full bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <h3 className="font-headline text-headline-md text-light-on-surface">Badges &amp; milestones</h3>
              <span className="font-label text-label-sm text-light-primary tabular-nums">6 earned</span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="p-gutter-md rounded-md bg-light-surface-container-low flex items-center gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent-sun text-on-accent-sun shrink-0">
                  <span className="material-symbols-outlined text-title-lg" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">5-Day Momentum</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">Practiced 5 days in a row without skipping.</p>
                </div>
              </div>
              <div className="p-gutter-md rounded-md border-2 border-dashed border-light-outline-variant bg-light-surface-container-lowest flex items-center gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high text-light-on-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-title-lg">lock_open</span>
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">Next: Level 8 · Concept Strategist</p>
                  <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">Complete AP Calculus Unit 3 (+180 XP) to unlock.</p>
                </div>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
};

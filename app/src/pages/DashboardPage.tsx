import React from 'react';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { StatusCards } from '../components/dashboard/StatusCards';
import { AnalyticsSection } from '../components/dashboard/AnalyticsSection';

export const DashboardPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-light-surface antialiased">
      <DashboardHeader />
      <main className="relative z-10 w-full max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg text-light-on-surface">Your learning status & analytics</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">Track your mastery across Bloom's thinking levels, weekly focus, and unit readiness.</p>
          </div>
          <button className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-transform">
            Start Unit 3 check
          </button>
        </section>
        
        <StatusCards />
        <AnalyticsSection />
      </main>
    </div>
  );
};

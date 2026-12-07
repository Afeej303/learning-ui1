import React from 'react';
import { LandingHeader } from '../components/landing/LandingHeader';
import { LandingHero } from '../components/landing/LandingHero';
import { SubjectShowcase } from '../components/landing/SubjectShowcase';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-light-surface antialiased flex flex-col">
      <LandingHeader />
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-page-margin">
        <LandingHero />
        <SubjectShowcase />
      </main>
      <footer className="w-full border-t border-light-outline-variant bg-light-surface-container-lowest py-gutter-md">
        <div className="max-w-6xl mx-auto px-page-margin text-center">
          <p className="font-label text-label-sm text-light-on-surface-variant">SparkUnit · Unit tests & concept mastery</p>
        </div>
      </footer>
    </div>
  );
};

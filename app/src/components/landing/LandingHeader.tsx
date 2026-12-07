import React from 'react';

export const LandingHeader: React.FC = () => {
  return (
    <header className="relative z-10 w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg flex-wrap">
        <div className="flex items-center gap-gutter-sm">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary text-light-on-primary shrink-0">
            <span className="material-symbols-outlined text-title-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          </div>
          <span className="font-headline text-headline-md text-light-on-surface">SparkUnit</span>
        </div>

        <nav className="hidden md:flex items-center gap-gutter-lg" aria-label="Primary">
          <a href="#subjects" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors">Subject modes</a>
          <a href="#preview" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors">For students</a>
          <a href="#preview" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors">For teachers</a>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a href="/signin" className="px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low">
            Student sign in
          </a>
          <a href="/signin" className="px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container">
            Teacher sign in
          </a>
        </div>
      </div>
    </header>
  );
};

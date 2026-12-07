import React, { useState } from 'react';

export const SignInPage: React.FC = () => {
  const [role, setRole] = useState<'student' | 'teacher'>('student');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-light-surface flex items-center justify-center p-page-margin">
      <main className="w-full max-w-md flex flex-col gap-gutter-lg">
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-light-primary text-light-on-primary">
            <span className="material-symbols-outlined text-headline-md" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          </div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Sign in to SparkUnit</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Pick your role to open your subjects or class analytics.</p>
        </div>

        <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant border-b-4 rounded-lg p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-light-surface-container-low" role="tablist">
            <button 
              onClick={() => setRole('student')}
              className={`py-2 px-3 rounded font-label text-label-lg transition-colors ${role === 'student' ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant'}`}
            >
              Student
            </button>
            <button 
              onClick={() => setRole('teacher')}
              className={`py-2 px-3 rounded font-label text-label-lg transition-colors ${role === 'teacher' ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant'}`}
            >
              Teacher
            </button>
          </div>

          <form className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface">School email</label>
              <input type="email" className="w-full px-gutter-md py-2.5 rounded border-2 border-light-outline-variant bg-light-surface-container-lowest focus:border-light-primary focus:outline-none" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-md text-light-on-surface">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} className="w-full pl-gutter-md pr-11 py-2.5 rounded border-2 border-light-outline-variant bg-light-surface-container-lowest focus:border-light-primary focus:outline-none" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-2 top-1/2 -translate-y-1/2 text-light-on-surface-variant">
                  <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            <button type="submit" className="w-full px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container">
              Sign in as {role}
            </button>
          </form>
        </article>
      </main>
    </div>
  );
};

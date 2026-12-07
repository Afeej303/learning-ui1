import React from 'react';

const TeacherDashboard: React.FC = () => {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <h1 className="font-display text-display-lg text-light-on-surface">Teacher Dashboard</h1>
      <p className="font-body text-body-lg text-light-on-surface-variant">Welcome back, Teacher!</p>
      <div className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg">
        <h2 className="font-title text-title-lg mb-gutter-md">Your Classes</h2>
        <p className="font-body text-body-md">No active classes.</p>
      </div>
    </div>
  );
};

export default TeacherDashboard;

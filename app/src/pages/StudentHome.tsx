import React from 'react';

const StudentHome: React.FC = () => {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <h1 className="font-display text-display-lg text-light-on-surface">Student Home</h1>
      <p className="font-body text-body-lg text-light-on-surface-variant">Welcome back, Nia!</p>
      <div className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg">
        <h2 className="font-title text-title-lg mb-gutter-md">Today's Due Work</h2>
        <p className="font-body text-body-md">You have no pending assignments.</p>
      </div>
    </div>
  );
};

export default StudentHome;

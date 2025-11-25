import React from 'react';

const GoalProgress = ({ goal }) => {
  return (
    <div className="goal-card">
      <h3>Test Goal: {goal?.description || 'No description'}</h3>
      <p>Target: {goal?.target}</p>
      <p>Current: {goal?.current}</p>
    </div>
  );
};

export default GoalProgress;
import React from 'react';

const GoalsOverview = ({ goals = [] }) => {
  const completedGoals = goals.filter(goal => goal.completed).length;
  const totalGoals = goals.length;
  const completionRate = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;
  
  const inProgressGoals = totalGoals - completedGoals;
  const overdueGoals = goals.filter(goal => {
    if (goal.completed) return false;
    const today = new Date();
    const deadline = new Date(goal.deadline);
    return deadline < today;
  }).length;

  return (
    <div className="goals-summary">
      <div className="summary-card">
        <h3>Total Goals</h3>
        <p className="summary-number">{totalGoals}</p>
        <span className="stat-label">All goals</span>
      </div>
      
      <div className="summary-card">
        <h3>Completed</h3>
        <p className="summary-number completed">{completedGoals}</p>
        <span className="stat-label">Achieved</span>
      </div>
      
      <div className="summary-card">
        <h3>In Progress</h3>
        <p className="summary-number in-progress">{inProgressGoals}</p>
        <span className="stat-label">Active goals</span>
      </div>
      
      <div className="summary-card">
        <h3>Overdue</h3>
        <p className="summary-number overdue">{overdueGoals}</p>
        <span className="stat-label">Need attention</span>
      </div>
      
      <div className="summary-card">
        <h3>Success Rate</h3>
        <p className="summary-number">{Math.round(completionRate)}%</p>
        <span className="stat-label">Completion rate</span>
      </div>
    </div>
  );
};

export default GoalsOverview;
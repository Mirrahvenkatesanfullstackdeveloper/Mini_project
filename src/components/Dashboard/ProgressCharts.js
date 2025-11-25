import React from 'react';

const ProgressCharts = ({ workouts, goals, weightEntries }) => {
  // Simple chart data for workout frequency
  const getWorkoutData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const workoutsOnDate = workouts.filter(workout => workout.date === date);
      return {
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        workouts: workoutsOnDate.length,
        calories: workoutsOnDate.reduce((sum, w) => sum + parseInt(w.calories || 0), 0)
      };
    });
  };

  const workoutData = getWorkoutData();
  const maxWorkouts = Math.max(...workoutData.map(d => d.workouts), 1);

  return (
    <div className="progress-charts">
      <h2>Progress Analytics</h2>
      
      <div className="charts-grid">
        {/* Workout Frequency Chart */}
        <div className="chart-card">
          <h3>Workout Frequency (Last 7 Days)</h3>
          <div className="chart">
            {workoutData.map((day, index) => (
              <div key={index} className="bar-container">
                <div 
                  className="bar"
                  style={{ height: `${(day.workouts / maxWorkouts) * 100}%` }}
                  title={`${day.date}: ${day.workouts} workouts, ${day.calories} calories`}
                ></div>
                <span className="bar-label">{day.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Goals Progress */}
        <div className="chart-card">
          <h3>Goals Progress</h3>
          <div className="goals-progress">
            {goals.slice(0, 5).map(goal => {
              const progress = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
              return (
                <div key={goal.id} className="goal-progress-item">
                  <div className="goal-info">
                    <span className="goal-name">{goal.description}</span>
                    <span className="goal-percentage">{Math.round(progress)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="stats-card">
          <h3>Quick Overview</h3>
          <div className="quick-stats">
            <div className="stat">
              <span className="stat-label">Total Workouts</span>
              <span className="stat-value">{workouts.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Active Goals</span>
              <span className="stat-value">{goals.filter(g => !g.completed).length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Weight Entries</span>
              <span className="stat-value">{weightEntries.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">This Week</span>
              <span className="stat-value">
                {workouts.filter(w => {
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return new Date(w.date) >= weekAgo;
                }).length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressCharts;
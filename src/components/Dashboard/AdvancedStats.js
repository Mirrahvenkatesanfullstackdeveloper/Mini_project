import React from 'react';

const AdvancedStats = ({ workouts, goals, weightEntries }) => {
  // Calculate advanced statistics
  const calculateStats = () => {
    const totalWorkouts = workouts.length;
    const totalCalories = workouts.reduce((sum, workout) => sum + parseInt(workout.calories || 0), 0);
    const avgCaloriesPerWorkout = totalWorkouts > 0 ? Math.round(totalCalories / totalWorkouts) : 0;
    
    // Workout frequency (workouts per week)
    const workoutDates = [...new Set(workouts.map(w => w.date))];
    const workoutsPerWeek = workoutDates.length > 0 ? (workoutDates.length / 4).toFixed(1) : 0;
    
    // Goal completion rate
    const completedGoals = goals.filter(goal => goal.completed).length;
    const goalCompletionRate = goals.length > 0 ? Math.round((completedGoals / goals.length) * 100) : 0;
    
    // Weight progress
    const weightProgress = weightEntries.length >= 2 ? 
      (weightEntries[0].weight - weightEntries[weightEntries.length - 1].weight).toFixed(1) : 0;

    return {
      totalWorkouts,
      totalCalories,
      avgCaloriesPerWorkout,
      workoutsPerWeek,
      goalCompletionRate,
      weightProgress,
      completedGoals,
      totalGoals: goals.length
    };
  };

  const stats = calculateStats();

  return (
    <div className="advanced-stats">
      <h2>Advanced Analytics</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Workout Frequency</h3>
          <p className="stat-number">{stats.workoutsPerWeek}</p>
          <span className="stat-label">Workouts per week</span>
        </div>
        
        <div className="stat-card">
          <h3>Avg Calories/Workout</h3>
          <p className="stat-number">{stats.avgCaloriesPerWorkout}</p>
          <span className="stat-label">Calories per session</span>
        </div>
        
        <div className="stat-card">
          <h3>Goal Completion</h3>
          <p className="stat-number">{stats.goalCompletionRate}%</p>
          <span className="stat-label">{stats.completedGoals}/{stats.totalGoals} goals</span>
        </div>
        
        <div className="stat-card">
          <h3>Weight Progress</h3>
          <p className={`stat-number ${stats.weightProgress > 0 ? 'positive' : stats.weightProgress < 0 ? 'negative' : ''}`}>
            {stats.weightProgress > 0 ? '+' : ''}{stats.weightProgress}kg
          </p>
          <span className="stat-label">Total change</span>
        </div>
      </div>
    </div>
  );
};

export default AdvancedStats;
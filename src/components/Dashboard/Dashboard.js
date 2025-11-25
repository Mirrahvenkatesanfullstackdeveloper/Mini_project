import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import WorkoutForm from './WorkoutForm';
import AdvancedStats from './AdvancedStats';
import ProgressCharts from './ProgressCharts';

const Dashboard = () => {
  const [workouts, setWorkouts] = useState([]);
  const [goals, setGoals] = useState([]);
  const [weightEntries, setWeightEntries] = useState([]);
  const [showWorkoutForm, setShowWorkoutForm] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const { user, logout } = useAuth();

  // Load data from localStorage
  useEffect(() => {
    const savedWorkouts = localStorage.getItem('workouts');
    const savedGoals = localStorage.getItem('fitnessGoals');
    const savedWeights = localStorage.getItem('weightEntries');

    if (savedWorkouts) setWorkouts(JSON.parse(savedWorkouts));
    if (savedGoals) setGoals(JSON.parse(savedGoals));
    if (savedWeights) setWeightEntries(JSON.parse(savedWeights));
  }, []);

  // Save workouts to localStorage
  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
  }, [workouts]);

  const addWorkout = (workout) => {
    const newWorkout = { 
      ...workout, 
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setWorkouts([newWorkout, ...workouts]);
    setShowWorkoutForm(false);
  };

  const deleteWorkout = (id) => {
    if (window.confirm('Are you sure you want to delete this workout?')) {
      setWorkouts(workouts.filter(workout => workout.id !== id));
    }
  };

  // Calculate dashboard statistics
  const calculateStats = () => {
    const totalWorkouts = workouts.length;
    const totalCalories = workouts.reduce((sum, workout) => sum + parseInt(workout.calories || 0), 0);
    const totalDuration = workouts.reduce((sum, workout) => sum + parseInt(workout.duration || 0), 0);
    
    // Calculate active days (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const activeDays = new Set(
      workouts
        .filter(workout => new Date(workout.date) >= thirtyDaysAgo)
        .map(workout => workout.date)
    ).size;

    // Calculate current streak
    const sortedWorkoutDates = [...new Set(workouts.map(w => w.date))].sort().reverse();
    let currentStreak = 0;
    let currentDate = new Date();
    
    while (true) {
      const dateStr = currentDate.toISOString().split('T')[0];
      if (sortedWorkoutDates.includes(dateStr)) {
        currentStreak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return {
      totalWorkouts,
      totalCalories,
      totalDuration,
      activeDays,
      currentStreak
    };
  };

  const getWeightProgress = () => {
    if (weightEntries.length < 2) return { change: 0, trend: 'stable' };
    
    const sortedWeights = [...weightEntries].sort((a, b) => new Date(a.date) - new Date(b.date));
    const latest = sortedWeights[sortedWeights.length - 1].weight;
    const previous = sortedWeights[0].weight;
    const change = (latest - previous).toFixed(1);
    
    return {
      change: Math.abs(change),
      trend: change < 0 ? 'down' : change > 0 ? 'up' : 'stable',
      currentWeight: latest
    };
  };

  const getGoalsProgress = () => {
    const activeGoals = goals.filter(goal => !goal.completed);
    const completedGoals = goals.filter(goal => goal.completed);
    
    const upcomingDeadlines = activeGoals
      .filter(goal => {
        const daysRemaining = (new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24);
        return daysRemaining <= 7 && daysRemaining >= 0;
      })
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    return {
      total: goals.length,
      completed: completedGoals.length,
      active: activeGoals.length,
      upcomingDeadlines
    };
  };

  const getRecentWorkouts = () => {
    return workouts
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  };

  const stats = calculateStats();
  const weightProgress = getWeightProgress();
  const goalsProgress = getGoalsProgress();
  const recentWorkouts = getRecentWorkouts();

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="welcome-section">
            <h1>Welcome back, {user?.name || 'User'}! 👋</h1>
            <p className="dashboard-subtitle">Here's your fitness overview</p>
          </div>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="dashboard-tabs">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab ${activeTab === 'workouts' ? 'active' : ''}`}
          onClick={() => setActiveTab('workouts')}
        >
          Workouts
        </button>
        <button 
          className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          Progress
        </button>
      </div>

      <div className="dashboard-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="overview-tab">
            {/* Quick Stats */}
            <div className="quick-stats">
              <div className="stat-card">
                <div className="stat-icon">💪</div>
                <div className="stat-info">
                  <h3>Total Workouts</h3>
                  <p className="stat-number">{stats.totalWorkouts}</p>
                  <span className="stat-label">This month</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🔥</div>
                <div className="stat-info">
                  <h3>Calories Burned</h3>
                  <p className="stat-number">{stats.totalCalories.toLocaleString()}</p>
                  <span className="stat-label">Total calories</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <div className="stat-info">
                  <h3>Active Days</h3>
                  <p className="stat-number">{stats.activeDays}</p>
                  <span className="stat-label">Last 30 days</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">⚡</div>
                <div className="stat-info">
                  <h3>Current Streak</h3>
                  <p className="stat-number">{stats.currentStreak} days</p>
                  <span className="stat-label">Keep it up!</span>
                </div>
              </div>
            </div>

            {/* Weight Progress */}
            <div className="weight-progress-card">
              <h2>Weight Progress</h2>
              {weightEntries.length > 0 ? (
                <div className="weight-progress">
                  <div className="weight-current">
                    <span className="weight-value">{weightProgress.currentWeight} kg</span>
                    <span className="weight-change">
                      {weightProgress.trend === 'down' ? '↓' : 
                       weightProgress.trend === 'up' ? '↑' : '→'} 
                      {weightProgress.change} kg
                    </span>
                  </div>
                  <p className="weight-trend">
                    {weightProgress.trend === 'down' ? 'Great job! You\'re losing weight.' :
                     weightProgress.trend === 'up' ? 'Consider adjusting your routine.' :
                     'Your weight is stable. Keep maintaining!'}
                  </p>
                </div>
              ) : (
                <p>No weight data yet. <a href="/weight">Start tracking your weight</a></p>
              )}
            </div>

            {/* Goals Overview */}
            <div className="goals-overview-card">
              <div className="goals-header">
                <h2>Goals Progress</h2>
                <a href="/goals" className="view-all-link">View All</a>
              </div>
              {goals.length > 0 ? (
                <div className="goals-summary">
                  <div className="goals-stats">
                    <div className="goal-stat">
                      <span className="goal-stat-number">{goalsProgress.total}</span>
                      <span className="goal-stat-label">Total</span>
                    </div>
                    <div className="goal-stat">
                      <span className="goal-stat-number completed">{goalsProgress.completed}</span>
                      <span className="goal-stat-label">Completed</span>
                    </div>
                    <div className="goal-stat">
                      <span className="goal-stat-number active">{goalsProgress.active}</span>
                      <span className="goal-stat-label">Active</span>
                    </div>
                  </div>
                  
                  {goalsProgress.upcomingDeadlines.length > 0 && (
                    <div className="upcoming-deadlines">
                      <h4>Upcoming Deadlines</h4>
                      {goalsProgress.upcomingDeadlines.slice(0, 3).map(goal => (
                        <div key={goal.id} className="deadline-item">
                          <span className="goal-name">{goal.description}</span>
                          <span className="deadline-date">
                            {new Date(goal.deadline).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p>No goals set yet. <a href="/goals">Create your first goal</a></p>
              )}
            </div>

            {/* Recent Workouts */}
            <div className="recent-workouts-card">
              <div className="workouts-header">
                <h2>Recent Workouts</h2>
                <button 
                  onClick={() => setShowWorkoutForm(true)}
                  className="add-workout-btn"
                >
                  + Add Workout
                </button>
              </div>
              
              {recentWorkouts.length > 0 ? (
                <div className="recent-workouts-list">
                  {recentWorkouts.map(workout => (
                    <div key={workout.id} className="recent-workout-item">
                      <div className="workout-type">{workout.type}</div>
                      <div className="workout-details">
                        <span>{workout.duration} min</span>
                        <span>{workout.calories} cal</span>
                      </div>
                      <div className="workout-date">
                        {new Date(workout.date).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No workouts yet. Add your first workout to see your progress!</p>
              )}
            </div>

            {/* Advanced Stats Component */}
            <AdvancedStats 
              workouts={workouts}
              goals={goals}
              weightEntries={weightEntries}
            />
          </div>
        )}

        {/* Workouts Tab */}
        {activeTab === 'workouts' && (
          <div className="workouts-tab">
            <div className="workout-section">
              <div className="section-header">
                <h2>Your Workouts</h2>
                <button 
                  onClick={() => setShowWorkoutForm(true)}
                  className="add-workout-btn primary"
                >
                  + Add New Workout
                </button>
              </div>

              {showWorkoutForm && (
                <WorkoutForm 
                  onSave={addWorkout}
                  onCancel={() => setShowWorkoutForm(false)}
                />
              )}

              <div className="workouts-list">
                {workouts.length === 0 ? (
                  <div className="empty-state">
                    <p>No workouts yet. Add your first workout to get started!</p>
                    <button 
                      onClick={() => setShowWorkoutForm(true)}
                      className="add-workout-btn"
                    >
                      + Add Your First Workout
                    </button>
                  </div>
                ) : (
                  <div className="workouts-grid">
                    {workouts.map(workout => (
                      <div key={workout.id} className="workout-card">
                        <div className="workout-header">
                          <h3>{workout.type}</h3>
                          <button 
                            onClick={() => deleteWorkout(workout.id)}
                            className="delete-btn"
                          >
                            Delete
                          </button>
                        </div>
                        <div className="workout-details">
                          <div className="workout-stat">
                            <span className="stat-label">Duration</span>
                            <span className="stat-value">{workout.duration} min</span>
                          </div>
                          <div className="workout-stat">
                            <span className="stat-label">Calories</span>
                            <span className="stat-value">{workout.calories} cal</span>
                          </div>
                          <div className="workout-stat">
                            <span className="stat-label">Date</span>
                            <span className="stat-value">
                              {new Date(workout.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        {workout.notes && (
                          <p className="workout-notes">{workout.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === 'progress' && (
          <div className="progress-tab">
            <ProgressCharts 
              workouts={workouts}
              goals={goals}
              weightEntries={weightEntries}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
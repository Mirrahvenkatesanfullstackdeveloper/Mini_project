import React from 'react';

// Simple chart component (in real app, use libraries like Chart.js or Recharts)
const SimpleBarChart = ({ data, title }) => {
  const maxValue = Math.max(...data.map(item => item.value));
  
  return (
    <div className="chart-container">
      <h3>{title}</h3>
      <div className="chart">
        {data.map((item, index) => (
          <div key={index} className="bar-container">
            <div 
              className="bar"
              style={{ height: `${(item.value / maxValue) * 100}%` }}
            ></div>
            <span className="bar-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const WorkoutCharts = () => {
  // Sample data - in real app, this would come from your workouts
  const weeklyData = [
    { label: 'Mon', value: 45 },
    { label: 'Tue', value: 60 },
    { label: 'Wed', value: 30 },
    { label: 'Thu', value: 75 },
    { label: 'Fri', value: 50 },
    { label: 'Sat', value: 90 },
    { label: 'Sun', value: 40 }
  ];

  const workoutTypeData = [
    { label: 'Running', value: 35 },
    { label: 'Cycling', value: 25 },
    { label: 'Weights', value: 20 },
    { label: 'Yoga', value: 15 },
    { label: 'Swimming', value: 5 }
  ];

  const monthlyProgress = [
    { label: 'Week 1', value: 30 },
    { label: 'Week 2', value: 45 },
    { label: 'Week 3', value: 60 },
    { label: 'Week 4', value: 75 }
  ];

  return (
    <div className="charts-container">
      <div className="charts-header">
        <h1>Workout Analytics</h1>
        <p>Track your progress and workout patterns</p>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <SimpleBarChart 
            data={weeklyData} 
            title="Weekly Workout Minutes" 
          />
        </div>

        <div className="chart-card">
          <SimpleBarChart 
            data={workoutTypeData} 
            title="Workout Type Distribution" 
          />
        </div>

        <div className="chart-card">
          <SimpleBarChart 
            data={monthlyProgress} 
            title="Monthly Progress" 
          />
        </div>

        <div className="stats-overview">
          <h3>Performance Summary</h3>
          <div className="performance-stats">
            <div className="perf-stat">
              <h4>Average Workout Duration</h4>
              <p>52 minutes</p>
            </div>
            <div className="perf-stat">
              <h4>Most Active Day</h4>
              <p>Saturday</p>
            </div>
            <div className="perf-stat">
              <h4>Favorite Workout</h4>
              <p>Running</p>
            </div>
            <div className="perf-stat">
              <h4>Calories/Day Avg</h4>
              <p>493 kcal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutCharts;
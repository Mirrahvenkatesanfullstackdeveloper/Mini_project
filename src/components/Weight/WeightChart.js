import React, { useEffect, useRef, useCallback } from 'react';
import { 
  Chart, 
  LineController, 
  LineElement, 
  PointElement, 
  LinearScale, 
  CategoryScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register Chart.js components
Chart.register(
  LineController, 
  LineElement, 
  PointElement, 
  LinearScale, 
  CategoryScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const WeightChart = ({ data: weightEntries = [] }) => {  // ✅ Added default value
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // Prepare chart data with useCallback to avoid dependency issues
  const prepareChartData = useCallback(() => {
    // ✅ Check if weightEntries exists and has data
    if (!weightEntries || weightEntries.length === 0) return null;

    // Sort entries by date
    const sortedEntries = [...weightEntries].sort((a, b) => 
      new Date(a.date) - new Date(b.date)
    );

    const labels = sortedEntries.map(entry => {
      const date = new Date(entry.date);
      return `${date.getDate()}/${date.getMonth() + 1}`;
    });

    const data = sortedEntries.map(entry => entry.weight);

    // Calculate trend line
    const trendLine = calculateTrendLine(sortedEntries);

    return {
      labels,
      datasets: [
        {
          label: 'Weight (kg)',
          data: data,
          borderColor: '#8884d8',
          backgroundColor: 'rgba(136, 132, 216, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#8884d8',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
        },
        {
          label: 'Trend Line',
          data: trendLine,
          borderColor: '#ff6b6b',
          borderWidth: 2,
          borderDash: [5, 5],
          fill: false,
          pointRadius: 0,
          tension: 0.4,
        }
      ]
    };
  }, [weightEntries]);

  // Calculate linear regression trend line
  const calculateTrendLine = (entries) => {
    // ✅ Check if entries exists and has enough data
    if (!entries || entries.length < 2) return entries?.map(entry => entry.weight) || [];

    const n = entries.length;
    const x = entries.map((_, index) => index);
    const y = entries.map(entry => entry.weight);

    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((a, b, i) => a + b * y[i], 0);
    const sumXX = x.reduce((a, b) => a + b * b, 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    return x.map(xi => slope * xi + intercept);
  };

  // Calculate weight statistics
  const calculateStats = () => {
    // ✅ Check if weightEntries exists and has data
    if (!weightEntries || weightEntries.length === 0) return null;

    const weights = weightEntries.map(entry => entry.weight);
    
    // Sort by date to get proper first and last weights
    const sortedByDate = [...weightEntries].sort((a, b) => new Date(a.date) - new Date(b.date));
    const totalChange = sortedByDate[sortedByDate.length - 1].weight - sortedByDate[0].weight;
    const avgWeight = weights.reduce((a, b) => a + b, 0) / weights.length;
    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);

    return {
      totalChange: totalChange.toFixed(1),
      avgWeight: avgWeight.toFixed(1),
      minWeight: minWeight.toFixed(1),
      maxWeight: maxWeight.toFixed(1),
      isPositive: totalChange < 0
    };
  };

  // Initialize chart
  useEffect(() => {
    if (!chartRef.current || !weightEntries || weightEntries.length === 0) return;

    const chartData = prepareChartData();
    if (!chartData) return;

    // Destroy previous chart instance
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Create new chart
    chartInstance.current = new Chart(chartRef.current, {
      type: 'line',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Weight Progress Over Time',
            font: {
              size: 16,
              weight: 'bold'
            }
          },
          legend: {
            display: true,
            position: 'top',
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              label: function(context) {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                if (context.parsed.y !== null) {
                  label += `${context.parsed.y} kg`;
                }
                return label;
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Date'
            },
            grid: {
              display: false
            }
          },
          y: {
            title: {
              display: true,
              text: 'Weight (kg)'
            },
            beginAtZero: false,
            grid: {
              color: 'rgba(0, 0, 0, 0.1)'
            }
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        },
        elements: {
          line: {
            borderWidth: 3
          }
        }
      }
    });

    // Cleanup function
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [weightEntries, prepareChartData]);

  const stats = calculateStats();

  // ✅ Check if weightEntries is undefined or empty
  if (!weightEntries || weightEntries.length === 0) {
    return (
      <div className="weight-chart-container">
        <div className="chart-header">
          <h3>Weight Progress Analytics</h3>
        </div>
        <div className="no-data-message">
          <p>No weight data available yet.</p>
          <p className="no-data-subtitle">Start logging your weight to see beautiful charts and analytics!</p>
        </div>
      </div>
    );
  }

  if (weightEntries.length === 1) {
    return (
      <div className="weight-chart-container">
        <div className="chart-header">
          <h3>Weight Progress Analytics</h3>
          <span className="data-points">{weightEntries.length} data points</span>
        </div>
        <div className="single-point-message">
          <p>Great start! You've logged your first weight entry.</p>
          <p>Add more entries to see your progress chart and trends.</p>
        </div>
        <div className="chart-stats">
          <div className="stat-item">
            <span className="stat-label">Current Weight</span>
            <span className="stat-value">{weightEntries[0].weight} kg</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="weight-chart-container">
      <div className="chart-header">
        <h3>Weight Progress Analytics</h3>
        <span className="data-points">{weightEntries.length} data points</span>
      </div>

      {/* Statistics Overview */}
      {stats && (
        <div className="chart-stats">
          <div className="stat-item">
            <span className="stat-label">Total Change</span>
            <span className={`stat-value ${stats.isPositive ? 'positive' : 'negative'}`}>
              {stats.totalChange > 0 ? '+' : ''}{stats.totalChange} kg
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average Weight</span>
            <span className="stat-value">{stats.avgWeight} kg</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Weight Range</span>
            <span className="stat-value">{stats.minWeight} - {stats.maxWeight} kg</span>
          </div>
        </div>
      )}

      {/* Chart Canvas */}
      <div className="chart-wrapper">
        <canvas ref={chartRef}></canvas>
      </div>

      {/* Chart Insights */}
      <div className="chart-insights">
        <h4>Progress Insights</h4>
        {stats && (
          <div className="insights-content">
            <p>
              {stats.isPositive ? (
                <>🎉 Great job! You've lost <strong>{Math.abs(stats.totalChange)} kg</strong> overall.</>
              ) : stats.totalChange > 0 ? (
                <>📈 You've gained <strong>{stats.totalChange} kg</strong>. Consider adjusting your routine.</>
              ) : (
                <>⚖️ Your weight has remained stable. Keep maintaining!</>
              )}
            </p>
            {weightEntries.length >= 3 && (
              <p className="trend-info">
                Trend analysis shows your {stats.isPositive ? 'weight loss' : 'weight gain'} pattern over time.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default WeightChart;
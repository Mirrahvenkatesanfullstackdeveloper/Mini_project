import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import WeightChart from './WeightChart';

const WeightTracking = () => {
  // eslint-disable-next-line no-unused-vars
  const { user } = useAuth();
  const [weightEntries, setWeightEntries] = useState([
    { id: 1, date: '2024-11-15', weight: 70 },
    { id: 2, date: '2024-11-18', weight: 69.5 },
    { id: 3, date: '2024-11-21', weight: 69 }
  ]);
  
  const [newWeight, setNewWeight] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: ''
  });

  const [editingEntry, setEditingEntry] = useState(null);
  const [showChart, setShowChart] = useState(true);

  // Load weight entries from localStorage on component mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('weightEntries');
    if (savedEntries) {
      setWeightEntries(JSON.parse(savedEntries));
    }
  }, []);

  // Save weight entries to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('weightEntries', JSON.stringify(weightEntries));
  }, [weightEntries]);

  const handleWeightChange = (e) => {
    setNewWeight({
      ...newWeight,
      [e.target.name]: e.target.value
    });
  };

  const addWeightEntry = (e) => {
    e.preventDefault();
    if (!newWeight.weight) return;
    
    const entry = {
      id: Date.now(),
      date: newWeight.date,
      weight: parseFloat(newWeight.weight)
    };
    
    setWeightEntries([entry, ...weightEntries].sort((a, b) => new Date(b.date) - new Date(a.date)));
    setNewWeight({
      date: new Date().toISOString().split('T')[0],
      weight: ''
    });
  };

  const updateWeightEntry = (e) => {
    e.preventDefault();
    if (!newWeight.weight) return;

    setWeightEntries(weightEntries.map(entry => 
      entry.id === editingEntry.id 
        ? { ...entry, date: newWeight.date, weight: parseFloat(newWeight.weight) }
        : entry
    ).sort((a, b) => new Date(b.date) - new Date(a.date)));

    setEditingEntry(null);
    setNewWeight({
      date: new Date().toISOString().split('T')[0],
      weight: ''
    });
  };

  const deleteWeightEntry = (id) => {
    if (window.confirm('Are you sure you want to delete this weight entry?')) {
      setWeightEntries(weightEntries.filter(entry => entry.id !== id));
    }
  };

  const startEditing = (entry) => {
    setEditingEntry(entry);
    setNewWeight({
      date: entry.date,
      weight: entry.weight.toString()
    });
  };

  const cancelEditing = () => {
    setEditingEntry(null);
    setNewWeight({
      date: new Date().toISOString().split('T')[0],
      weight: ''
    });
  };

  const getWeightChange = () => {
    if (weightEntries.length < 2) return 0;
    const sortedEntries = [...weightEntries].sort((a, b) => new Date(a.date) - new Date(b.date));
    const latest = sortedEntries[sortedEntries.length - 1].weight;
    const oldest = sortedEntries[0].weight;
    return (latest - oldest).toFixed(1);
  };

  const getWeeklyProgress = () => {
    if (weightEntries.length < 2) return 0;
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const recentWeights = weightEntries
      .filter(entry => new Date(entry.date) >= oneWeekAgo)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    if (recentWeights.length < 2) return 0;
    
    const latest = recentWeights[recentWeights.length - 1].weight;
    const oldestRecent = recentWeights[0].weight;
    return (latest - oldestRecent).toFixed(1);
  };

  const exportWeightData = () => {
    const dataStr = JSON.stringify(weightEntries, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'weight-data.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="weight-container">
      <div className="weight-header">
        <h1>Weight Tracking</h1>
        <p>Monitor your weight journey with advanced analytics</p>
      </div>

      <div className="weight-content">
        {/* Enhanced Stats Section */}
        <div className="weight-stats">
          <div className="weight-stat-card">
            <h3>Current Weight</h3>
            <p className="weight-number">
              {weightEntries.length > 0 ? weightEntries[0].weight : '--'} kg
            </p>
            <span className="stat-label">Latest entry</span>
          </div>
          
          <div className="weight-stat-card">
            <h3>Total Change</h3>
            <p className={`weight-number ${
              getWeightChange() < 0 ? 'positive' : 
              getWeightChange() > 0 ? 'negative' : 'neutral'
            }`}>
              {getWeightChange() > 0 ? '+' : ''}{getWeightChange()} kg
            </p>
            <span className="stat-label">Overall progress</span>
          </div>
          
          <div className="weight-stat-card">
            <h3>Weekly Change</h3>
            <p className={`weight-number ${
              getWeeklyProgress() < 0 ? 'positive' : 
              getWeeklyProgress() > 0 ? 'negative' : 'neutral'
            }`}>
              {getWeeklyProgress() > 0 ? '+' : ''}{getWeeklyProgress()} kg
            </p>
            <span className="stat-label">Last 7 days</span>
          </div>
          
          <div className="weight-stat-card">
            <h3>Entries</h3>
            <p className="weight-number">{weightEntries.length}</p>
            <span className="stat-label">Total records</span>
          </div>
        </div>

        {/* Chart Visualization */}
        {showChart && weightEntries.length > 0 && (
          <div className="weight-chart-card">
            <div className="chart-header">
              <h2>Weight Progress Chart</h2>
              <button 
                onClick={() => setShowChart(false)}
                className="toggle-btn"
              >
                Hide Chart
              </button>
            </div>
            <WeightChart data={weightEntries} />
          </div>
        )}

        {!showChart && (
          <button 
            onClick={() => setShowChart(true)}
            className="toggle-btn show-chart-btn"
          >
            Show Progress Chart
          </button>
        )}

        {/* Weight Form */}
        <div className="weight-form-card">
          <h2>{editingEntry ? 'Edit Weight Entry' : 'Log New Weight'}</h2>
          <form onSubmit={editingEntry ? updateWeightEntry : addWeightEntry}>
            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={newWeight.date}
                  onChange={handleWeightChange}
                  required
                  max={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  min="30"
                  max="300"
                  name="weight"
                  value={newWeight.weight}
                  onChange={handleWeightChange}
                  placeholder="Enter weight in kg"
                  required
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="save-btn">
                {editingEntry ? 'Update Entry' : 'Add Weight Entry'}
              </button>
              {editingEntry && (
                <button type="button" onClick={cancelEditing} className="cancel-btn">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Weight History with Enhanced Features */}
        <div className="weight-history">
          <div className="history-header">
            <h2>Weight History</h2>
            <div className="history-actions">
              <button onClick={exportWeightData} className="export-btn">
                Export Data
              </button>
            </div>
          </div>

          {weightEntries.length === 0 ? (
            <div className="empty-state">
              <p>No weight entries yet. Start tracking your progress!</p>
              <p className="empty-subtitle">Add your first weight entry above to see your progress chart and statistics.</p>
            </div>
          ) : (
            <div className="weight-entries">
              {weightEntries.map((entry, index) => {
                const previousEntry = weightEntries[index + 1];
                const change = previousEntry ? (entry.weight - previousEntry.weight).toFixed(1) : null;
                
                return (
                  <div key={entry.id} className="weight-entry">
                    <div className="entry-info">
                      <span className="entry-date">{entry.date}</span>
                      <span className="entry-weight">{entry.weight} kg</span>
                      {change && (
                        <span className={`weight-change ${
                          change < 0 ? 'positive' : change > 0 ? 'negative' : 'neutral'
                        }`}>
                          {change > 0 ? '+' : ''}{change} kg
                        </span>
                      )}
                    </div>
                    <div className="entry-actions">
                      <button 
                        onClick={() => startEditing(entry)}
                        className="edit-btn"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => deleteWeightEntry(entry.id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeightTracking;
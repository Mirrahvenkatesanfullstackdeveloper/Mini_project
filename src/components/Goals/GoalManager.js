import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import GoalProgress from './GoalProgress';
import GoalsOverview from './GoalsOverview';

// Debug lines to check the import
console.log('GoalProgress component:', GoalProgress);
console.log('Type of GoalProgress:', typeof GoalProgress);

const GoalManager = () => {
  // eslint-disable-next-line no-unused-vars
  const { user } = useAuth();
  
  // State for goals data
  const [goals, setGoals] = useState([
    { 
      id: 1, 
      type: 'weight_loss', 
      target: 65, 
      current: 69, 
      startValue: 70,
      deadline: '2024-12-31',
      description: 'Lose 5kg for summer',
      category: 'health',
      priority: 'high',
      completed: false,
      createdAt: '2024-11-01'
    },
    { 
      id: 2, 
      type: 'workout_completion', 
      target: 30, 
      current: 12, 
      startValue: 0,
      deadline: '2024-12-15',
      description: 'Complete 30 workouts this month',
      category: 'fitness',
      priority: 'medium',
      completed: false,
      createdAt: '2024-11-01'
    }
  ]);

  // State for new goal form
  const [newGoal, setNewGoal] = useState({
    type: 'weight_loss',
    target: '',
    deadline: '',
    description: '',
    category: 'fitness',
    priority: 'medium'
  });

  // State for editing and filtering
  const [editingGoal, setEditingGoal] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showCompleted, setShowCompleted] = useState(true);

  // ===== EFFECT HOOKS =====
  
  // Load goals from localStorage on component mount
  useEffect(() => {
    const savedGoals = localStorage.getItem('fitnessGoals');
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals));
    }
  }, []);

  // Save goals to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('fitnessGoals', JSON.stringify(goals));
  }, [goals]);

  // ===== EVENT HANDLERS =====

  const handleGoalChange = (e) => {
    setNewGoal({
      ...newGoal,
      [e.target.name]: e.target.value
    });
  };

  const addGoal = (e) => {
    e.preventDefault();
    if (!newGoal.target || !newGoal.deadline || !newGoal.description) return;

    const goal = {
      id: Date.now(),
      type: newGoal.type,
      target: parseFloat(newGoal.target),
      current: 0,
      startValue: 0,
      deadline: newGoal.deadline,
      description: newGoal.description,
      category: newGoal.category,
      priority: newGoal.priority,
      completed: false,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setGoals([...goals, goal]);
    setNewGoal({
      type: 'weight_loss',
      target: '',
      deadline: '',
      description: '',
      category: 'fitness',
      priority: 'medium'
    });
  };

  const updateGoal = (e) => {
    e.preventDefault();
    if (!newGoal.target || !newGoal.deadline || !newGoal.description) return;

    setGoals(goals.map(goal => 
      goal.id === editingGoal.id 
        ? { 
            ...goal, 
            type: newGoal.type,
            target: parseFloat(newGoal.target),
            deadline: newGoal.deadline,
            description: newGoal.description,
            category: newGoal.category,
            priority: newGoal.priority
          }
        : goal
    ));

    setEditingGoal(null);
    setNewGoal({
      type: 'weight_loss',
      target: '',
      deadline: '',
      description: '',
      category: 'fitness',
      priority: 'medium'
    });
  };

  const deleteGoal = (id) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      setGoals(goals.filter(goal => goal.id !== id));
    }
  };

  const toggleGoalCompletion = (id) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ));
  };

  const startEditing = (goal) => {
    setEditingGoal(goal);
    setNewGoal({
      type: goal.type,
      target: goal.target.toString(),
      deadline: goal.deadline,
      description: goal.description,
      category: goal.category,
      priority: goal.priority
    });
  };

  const cancelEditing = () => {
    setEditingGoal(null);
    setNewGoal({
      type: 'weight_loss',
      target: '',
      deadline: '',
      description: '',
      category: 'fitness',
      priority: 'medium'
    });
  };

  const updateGoalProgress = (id, newCurrent) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, current: parseFloat(newCurrent) } : goal
    ));
  };

  // ===== UTILITY FUNCTIONS =====

  const calculateDaysRemaining = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getGoalTypeLabel = (type) => {
    const types = {
      'weight_loss': 'Weight Loss',
      'weight_gain': 'Weight Gain',
      'workout_completion': 'Workout Completion',
      'calorie_burn': 'Calorie Burn',
      'running_distance': 'Running Distance',
      'muscle_gain': 'Muscle Gain'
    };
    return types[type] || type;
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: { class: 'priority-high', label: 'High' },
      medium: { class: 'priority-medium', label: 'Medium' },
      low: { class: 'priority-low', label: 'Low' }
    };
    return styles[priority] || styles.medium;
  };

  const getCategoryBadge = (category) => {
    const styles = {
      fitness: { class: 'category-fitness', label: 'Fitness' },
      health: { class: 'category-health', label: 'Health' },
      nutrition: { class: 'category-nutrition', label: 'Nutrition' },
      performance: { class: 'category-performance', label: 'Performance' }
    };
    return styles[category] || styles.fitness;
  };

  const getFilteredGoals = () => {
    let filtered = goals;
    
    if (activeFilter !== 'all') {
      filtered = filtered.filter(goal => goal.type === activeFilter);
    }
    
    if (!showCompleted) {
      filtered = filtered.filter(goal => !goal.completed);
    }
    
    return filtered;
  };

  // ===== RENDER LOGIC =====

  const filteredGoals = getFilteredGoals();

  return (
    <div className="goals-container">
      {/* Page Header */}
      <div className="page-header">
        <h1>Goal Management</h1>
        <p>Set, track, and achieve your fitness goals</p>
      </div>

      {/* Goals Overview Statistics */}
      <GoalsOverview goals={goals} />

      <div className="goals-content">
        {/* Goal Form Section */}
        <div className="goal-form-card">
          <h2>{editingGoal ? 'Edit Goal' : 'Create New Goal'}</h2>
          <form onSubmit={editingGoal ? updateGoal : addGoal}>
            <div className="form-row">
              <div className="form-group">
                <label>Goal Type</label>
                <select
                  name="type"
                  value={newGoal.type}
                  onChange={handleGoalChange}
                  required
                >
                  <option value="weight_loss">Weight Loss</option>
                  <option value="weight_gain">Weight Gain</option>
                  <option value="workout_completion">Workout Completion</option>
                  <option value="calorie_burn">Calorie Burn</option>
                  <option value="running_distance">Running Distance</option>
                  <option value="muscle_gain">Muscle Gain</option>
                </select>
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={newGoal.category}
                  onChange={handleGoalChange}
                  required
                >
                  <option value="fitness">Fitness</option>
                  <option value="health">Health</option>
                  <option value="nutrition">Nutrition</option>
                  <option value="performance">Performance</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Target</label>
                <input
                  type="number"
                  step="0.1"
                  name="target"
                  value={newGoal.target}
                  onChange={handleGoalChange}
                  placeholder={
                    newGoal.type.includes('weight') ? 'Target weight (kg)' : 
                    newGoal.type.includes('calorie') ? 'Target calories' :
                    newGoal.type.includes('running') ? 'Target distance (km)' :
                    'Target number'
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select
                  name="priority"
                  value={newGoal.priority}
                  onChange={handleGoalChange}
                  required
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={newGoal.deadline}
                  onChange={handleGoalChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  value={newGoal.description}
                  onChange={handleGoalChange}
                  placeholder="What do you want to achieve?"
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="save-btn">
                {editingGoal ? 'Update Goal' : 'Create Goal'}
              </button>
              {editingGoal && (
                <button type="button" onClick={cancelEditing} className="cancel-btn">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Goals List Section */}
        <div className="goals-list-section">
          <div className="section-header">
            <h2>Your Goals</h2>
            <div className="list-controls">
              <select 
                value={activeFilter} 
                onChange={(e) => setActiveFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Types</option>
                <option value="weight_loss">Weight Loss</option>
                <option value="workout_completion">Workouts</option>
                <option value="calorie_burn">Calories</option>
                <option value="running_distance">Running</option>
              </select>
              
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={showCompleted}
                  onChange={(e) => setShowCompleted(e.target.checked)}
                />
                Show Completed
              </label>
            </div>
          </div>

          {filteredGoals.length === 0 ? (
            <div className="empty-state">
              <p>No goals found. {activeFilter !== 'all' ? 'Try changing your filters.' : 'Create your first goal!'}</p>
            </div>
          ) : (
            <div className="goals-grid">
              {filteredGoals.map(goal => {
                console.log('Rendering goal:', goal);  // Debug line
                return (
                  <GoalProgress 
                    key={goal.id} 
                    goal={goal} 
                    onUpdate={updateGoalProgress}
                    onEdit={startEditing}
                    onDelete={deleteGoal}
                    onToggleComplete={toggleGoalCompletion}
                    calculateDaysRemaining={calculateDaysRemaining}
                    getGoalTypeLabel={getGoalTypeLabel}
                    getPriorityBadge={getPriorityBadge}
                    getCategoryBadge={getCategoryBadge}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoalManager;
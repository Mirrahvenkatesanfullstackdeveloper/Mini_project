import React, { useState } from 'react';

const WorkoutForm = ({ onSave, onCancel, initialData }) => {
  const [formData, setFormData] = useState({
    type: '',
    duration: '',
    calories: '',
    date: new Date().toISOString().split('T')[0],
    ...initialData
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.type) {
      newErrors.type = 'Please select a workout type';
    }

    if (!formData.duration || formData.duration < 1) {
      newErrors.duration = 'Duration must be at least 1 minute';
    }

    if (!formData.calories || formData.calories < 1) {
      newErrors.calories = 'Calories must be at least 1';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (onSave && typeof onSave === 'function') {
      onSave({
        ...formData,
        duration: parseInt(formData.duration),
        calories: parseInt(formData.calories)
      });
    } else {
      console.error('onSave function is not provided');
      if (onCancel && typeof onCancel === 'function') {
        onCancel();
      }
    }
  };

  const handleCancelClick = () => {
    if (onCancel && typeof onCancel === 'function') {
      onCancel();
    }
  };

  const workoutTypes = [
    { value: 'Running', label: '🏃 Running' },
    { value: 'Cycling', label: '🚴 Cycling' },
    { value: 'Swimming', label: '🏊 Swimming' },
    { value: 'Weight Training', label: '💪 Weight Training' },
    { value: 'Yoga', label: '🧘 Yoga' },
    { value: 'Walking', label: '🚶 Walking' },
    { value: 'HIIT', label: '🔥 HIIT' },
    { value: 'Pilates', label: '✨ Pilates' },
    { value: 'Boxing', label: '🥊 Boxing' },
    { value: 'Dance', label: '💃 Dance' }
  ];

  return (
    <div className="workout-form-overlay">
      <div className="workout-form">
        <div className="form-header">
          <h3>{initialData ? 'Edit Workout' : 'Add New Workout'}</h3>
          <button 
            type="button" 
            className="close-btn"
            onClick={handleCancelClick}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="workout-type">Workout Type *</label>
            <select
              id="workout-type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              className={errors.type ? 'error' : ''}
              required
            >
              <option value="">Select workout type</option>
              {workoutTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            {errors.type && <span className="error-message">{errors.type}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="workout-duration">Duration (minutes) *</label>
              <input
                id="workout-duration"
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                min="1"
                max="500"
                placeholder="e.g., 30"
                className={errors.duration ? 'error' : ''}
                required
              />
              {errors.duration && <span className="error-message">{errors.duration}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="workout-calories">Calories Burned *</label>
              <input
                id="workout-calories"
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
                min="1"
                max="5000"
                placeholder="e.g., 250"
                className={errors.calories ? 'error' : ''}
                required
              />
              {errors.calories && <span className="error-message">{errors.calories}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="workout-date">Date *</label>
            <input
              id="workout-date"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]}
              className={errors.date ? 'error' : ''}
              required
            />
            {errors.date && <span className="error-message">{errors.date}</span>}
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              onClick={handleCancelClick} 
              className="cancel-btn"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="save-btn"
            >
              {initialData ? 'Update Workout' : 'Save Workout'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WorkoutForm;
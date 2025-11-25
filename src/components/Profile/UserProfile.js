import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const UserProfile = () => {
  const { user } = useAuth(); // ← Removed unused 'logout'
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    age: '',
    height: '',
    weight: '',
    fitnessGoal: 'General Fitness'
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
    // In real app, you'd save to backend
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>User Profile</h1>
        <p>Manage your personal information and fitness goals</p>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <h2>Personal Information</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  name="age"
                  value={profile.age}
                  onChange={handleChange}
                  placeholder="Years"
                />
              </div>
              <div className="form-group">
                <label>Height</label>
                <input
                  type="number"
                  name="height"
                  value={profile.height}
                  onChange={handleChange}
                  placeholder="cm"
                />
              </div>
              <div className="form-group">
                <label>Weight</label>
                <input
                  type="number"
                  name="weight"
                  value={profile.weight}
                  onChange={handleChange}
                  placeholder="kg"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Fitness Goal</label>
              <select
                name="fitnessGoal"
                value={profile.fitnessGoal}
                onChange={handleChange}
              >
                <option value="General Fitness">General Fitness</option>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Endurance">Endurance Training</option>
                <option value="Sports Performance">Sports Performance</option>
              </select>
            </div>

            <button type="submit" className="save-btn">Save Profile</button>
          </form>
        </div>

        <div className="stats-card">
          <h2>Quick Stats</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <h3>Total Workouts</h3>
              <p className="stat-number">12</p>
            </div>
            <div className="stat-item">
              <h3>Calories Burned</h3>
              <p className="stat-number">3,450</p>
            </div>
            <div className="stat-item">
              <h3>Active Days</h3>
              <p className="stat-number">8</p>
            </div>
            <div className="stat-item">
              <h3>Current Streak</h3>
              <p className="stat-number">3 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
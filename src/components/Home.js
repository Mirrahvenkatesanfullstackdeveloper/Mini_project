import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to Fitness Tracker</h1>
        <p>Track your workouts, achieve your goals, and transform your life</p>
        
        {user ? (
          <Link to="/dashboard" className="cta-button">
            Go to Dashboard
          </Link>
        ) : (
          <div className="auth-buttons">
            <Link to="/login" className="cta-button primary">
              Get Started
            </Link>
            <Link to="/about" className="cta-button secondary">
              Learn More
            </Link>
          </div>
        )}
      </div>

      <div className="features-section">
        <h2>Why Choose Fitness Tracker?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📊 Track Progress</h3>
            <p>Monitor your workouts and see your improvement over time</p>
          </div>
          <div className="feature-card">
            <h3>🎯 Set Goals</h3>
            <p>Set personal fitness goals and track your achievements</p>
          </div>
          <div className="feature-card">
            <h3>💪 Stay Motivated</h3>
            <p>Get insights and stay motivated on your fitness journey</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
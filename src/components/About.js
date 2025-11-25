import React from 'react';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About Fitness Tracker</h1>
        
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            Fitness Tracker is designed to help you take control of your fitness journey. 
            We believe that everyone deserves access to tools that make tracking workouts 
            simple and effective.
          </p>
        </div>

        <div className="about-section">
          <h2>Features</h2>
          <ul>
            <li>Easy workout logging</li>
            <li>Progress tracking</li>
            <li>Personalized dashboard</li>
            <li>Goal setting</li>
            <li>Secure user accounts</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Get Started</h2>
          <p>
            Join thousands of users who are already transforming their fitness routines 
            with our easy-to-use tracking platform.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
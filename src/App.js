import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

// Public Components
import Home from './components/Home';           
import About from './components/About';         
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

// Dashboard & Analytics
import Dashboard from './components/Dashboard/Dashboard';
import AdvancedStats from './components/Dashboard/AdvancedStats';
import ProgressCharts from './components/Dashboard/ProgressCharts';
import WorkoutForm from './components/Dashboard/WorkoutForm';

// Weight Management
import WeightTracking from './components/Weight/WeightTracking';
import WeightChart from './components/Weight/WeightChart';

// Goals Management
import GoalManager from './components/Goals/GoalManager';
import GoalsOverview from './components/Goals/GoalsOverview';

// Profile & Workouts
import UserProfile from './components/Profile/UserProfile';        
import WorkoutCharts from './components/Profile/WorkoutCharts';

// Navigation
import Navigation from './components/Shared/Navigation';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/dashboard" />;
};

// Layout component for protected routes (with sidebar)
const DashboardLayout = ({ children }) => {
  return (
    <div className="app-container">
      <Navigation />
      <div className="main-content">
        {children}
      </div>
    </div>
  );
};

// Layout component for public routes (without sidebar)
const PublicLayout = ({ children }) => {
  return (
    <div className="public-container">
      {children}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* ===== PUBLIC ROUTES - No Sidebar ===== */}
            <Route 
              path="/" 
              element={
                <PublicLayout>
                  <Home />
                </PublicLayout>
              } 
            />
            <Route 
              path="/about" 
              element={
                <PublicLayout>
                  <About />
                </PublicLayout>
              } 
            />
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <PublicLayout>
                    <Login />
                  </PublicLayout>
                </PublicRoute>
              } 
            />
            <Route 
              path="/register" 
              element={
                <PublicRoute>
                  <PublicLayout>
                    <Register />
                  </PublicLayout>
                </PublicRoute>
              } 
            />

            {/* ===== DASHBOARD & ANALYTICS ===== */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <Dashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/analytics" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <WorkoutCharts />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/charts" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <WorkoutCharts />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/progress" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <ProgressCharts />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/stats" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <AdvancedStats />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* ===== WEIGHT MANAGEMENT ===== */}
            <Route 
              path="/weight" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <WeightTracking />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/weight/chart" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <WeightChart />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* ===== GOALS MANAGEMENT ===== */}
            <Route 
              path="/goals" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <GoalManager />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/goals/overview" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <GoalsOverview />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* ===== WORKOUTS ===== */}
            <Route 
              path="/workouts" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <div className="workouts-page">
                      <div className="page-header">
                        <h1>Workouts Management</h1>
                        <p>Track and manage your workout sessions</p>
                      </div>
                      <WorkoutForm 
                        onSave={(workoutData) => {
                          console.log('Workout saved:', workoutData);
                          
                          // Save to localStorage
                          const existingWorkouts = JSON.parse(localStorage.getItem('workouts') || '[]');
                          const newWorkout = {
                            ...workoutData,
                            id: Date.now(),
                            date: new Date().toISOString(),
                            completed: true
                          };
                          
                          existingWorkouts.push(newWorkout);
                          localStorage.setItem('workouts', JSON.stringify(existingWorkouts));
                          
                          // Show success message
                          alert('Workout saved successfully!');
                        }}
                      />
                    </div>
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* ===== PROFILE ===== */}
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <UserProfile />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* ===== FALLBACK ROUTES ===== */}
            <Route path="/home" element={<Navigate to="/" />} />
            <Route path="/signin" element={<Navigate to="/login" />} />
            <Route path="/signup" element={<Navigate to="/register" />} />
            
            {/* ===== 404 PAGE ===== */}
            <Route 
              path="*" 
              element={
                <ProtectedRoute>
                  <DashboardLayout>
                    <div className="not-found-page">
                      <div className="page-header">
                        <h1>404 - Page Not Found</h1>
                        <p>The page you're looking for doesn't exist.</p>
                      </div>
                      <div className="not-found-content">
                        <p>Try navigating to one of these pages:</p>
                        <div className="suggested-links">
                          <a href="/dashboard">Dashboard</a>
                          <a href="/weight">Weight Tracking</a>
                          <a href="/goals">Goals</a>
                          <a href="/workouts">Workouts</a>
                        </div>
                      </div>
                    </div>
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
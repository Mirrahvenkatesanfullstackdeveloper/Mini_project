import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navigation = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊', color: '#4ecdc4' },
    { path: '/weight', label: 'Weight', icon: '⚖️', color: '#ff6b6b' },
    { path: '/goals', label: 'Goals', icon: '🎯', color: '#9c27b0' },
    { path: '/workouts', label: 'Workouts', icon: '💪', color: '#ffa726' },
    { path: '/analytics', label: 'Analytics', icon: '📈', color: '#28a745' },
    { path: '/profile', label: 'Profile', icon: '👤', color: '#17a2b8' }
  ];

  const publicNavItems = [
    { path: '/', label: 'Home', icon: '🏠', color: '#667eea' },
    { path: '/about', label: 'About', icon: 'ℹ️', color: '#6c757d' }
  ];

  const isActiveLink = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  // Get all navigation items based on authentication
  const getAllNavItems = () => {
    return user ? [...navItems, ...publicNavItems] : publicNavItems;
  };

  const allNavItems = getAllNavItems();

  return (
    <nav className="navigation">
      {/* Desktop Navigation */}
      <div className="nav-container">
        {/* Brand */}
        <div className="nav-brand">
          <Link to={user ? "/dashboard" : "/"} className="brand-link">
            <div className="brand-icon">💪</div>
            <span className="brand-text">FitTrack Pro</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="nav-menu">
          {allNavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${isActiveLink(item.path) ? 'active' : ''}`}
              style={{
                '--active-color': item.color
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {isActiveLink(item.path) && <div className="active-indicator"></div>}
            </Link>
          ))}
        </div>

        {/* User Section - Only show when logged in */}
        {user ? (
          <div className="nav-user">
            <div className="user-info">
              <div className="user-avatar">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="user-details">
                <span className="user-name">{user?.name || 'User'}</span>
                <span className="user-status">Active</span>
              </div>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <span className="logout-icon">🚪</span>
              <span className="logout-text">Logout</span>
            </button>
          </div>
        ) : (
          <div className="nav-auth">
            <Link to="/login" className="auth-btn login-btn">
              Login
            </Link>
            <Link to="/register" className="auth-btn register-btn">
              Sign Up
            </Link>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <div className="mobile-user-info">
            {user ? (
              <>
                <div className="user-avatar large">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="user-details">
                  <span className="user-name">{user?.name || 'User'}</span>
                  <span className="user-email">{user?.email || ''}</span>
                </div>
              </>
            ) : (
              <div className="user-details">
                <span className="user-name">Welcome!</span>
                <span className="user-email">Please log in to continue</span>
              </div>
            )}
          </div>
          <button 
            onClick={toggleMobileMenu} 
            className="close-mobile-menu"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="mobile-nav-links">
          {allNavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`mobile-nav-link ${isActiveLink(item.path) ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                '--active-color': item.color
              }}
            >
              <span className="nav-icon" style={{ color: item.color }}>
                {item.icon}
              </span>
              <span className="nav-label">{item.label}</span>
              {isActiveLink(item.path) && <div className="active-dot"></div>}
            </Link>
          ))}
        </div>

        <div className="mobile-nav-footer">
          {user ? (
            <button onClick={handleLogout} className="mobile-logout-btn">
              <span className="logout-icon">🚪</span>
              Logout
            </button>
          ) : (
            <div className="mobile-auth-buttons">
              <Link 
                to="/login" 
                className="auth-btn login-btn"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="auth-btn register-btn"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navigation;
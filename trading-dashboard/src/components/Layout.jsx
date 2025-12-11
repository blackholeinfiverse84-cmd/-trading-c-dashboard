import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import ThemeToggle from './ThemeToggle';
import Button from './common/Button';
import './Layout.css';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { addToast } = useToast();
  const displayName = user?.username || 'Guest Trader';

  const handleLogout = () => {
    logout();
    addToast({
      title: 'Signed out',
      message: 'You have been logged out successfully.',
      variant: 'info',
    });
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Portfolio', path: '/portfolio', icon: '💼' },
    { name: 'Markets', path: '/markets', icon: '📈' },
    { name: 'Research', path: '/research', icon: '🔍' },
    { name: 'Orders', path: '/orders', icon: '📋' },
    { name: 'Settings', path: '/settings', icon: '⚙️' },
  ];

  const portfolioItems = [
    { name: 'Overview', path: '/portfolio', icon: '👁️' },
    { name: 'Holdings', path: '/portfolio/holdings', icon: '💰' },
    { name: 'Performance', path: '/portfolio/performance', icon: '📊' },
    { name: 'Allocation', path: '/portfolio/allocation', icon: '🥧' },
    { name: 'Transactions', path: '/portfolio/transactions', icon: '📝' },
  ];

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="layout">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <button className="menu-toggle" onClick={toggleSidebar}>
            ☰
          </button>
          <div className="navbar-brand">
            <h2>TradePro</h2>
          </div>
        </div>
        
        <div className="navbar-center">
          <div className="navbar-search">
            <input 
              type="text" 
              placeholder="Search stocks, crypto, commodities..." 
              className="search-input"
            />
            <button className="search-button">🔍</button>
          </div>
        </div>
        
        <div className="navbar-right">
          <div className="navbar-status">
            <span className="status-indicator"></span>
            <span>Live</span>
          </div>
          <div className="navbar-user-section">
            <div className="navbar-user-pill">
              <span className="navbar-user-avatar">{displayName.charAt(0).toUpperCase()}</span>
              <div className="navbar-username">
                <span className="text-muted">Signed in as</span>
                <strong>{displayName}</strong>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
          <ThemeToggle />
        </div>
      </nav>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Navigation</h3>
          <button className="sidebar-close" onClick={toggleSidebar}>×</button>
        </div>
        
        <div className="sidebar-nav">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.path} className={`nav-item ${isActive(item.path) ? 'active' : ''}`}>
                <button 
                  className="nav-link"
                  onClick={() => {
                    navigate(item.path);
                    if (window.innerWidth < 768) setSidebarOpen(false);
                  }}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
          
          <div className="sidebar-section">
            <h4>Portfolio</h4>
            <ul className="nav-list">
              {portfolioItems.map((item) => (
                <li key={item.path} className={`nav-item ${isActive(item.path) ? 'active' : ''}`}>
                  <button 
                    className="nav-link"
                    onClick={() => {
                      navigate(item.path);
                      if (window.innerWidth < 768) setSidebarOpen(false);
                    }}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-text">{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
    </div>
  );
};

export default Layout;
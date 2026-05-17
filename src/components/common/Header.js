import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import './Header.css';

function Header() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">💰 Finance App</h1>
        <nav className="header-nav">
          <button 
            className="theme-toggle"
            onClick={toggleTheme}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <span className="user-welcome">Welcome, User!</span>
        </nav>
      </div>
    </header>
  );
}

export default Header;

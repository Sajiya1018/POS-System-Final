import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog, faHome } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useConfig } from '../context/ConfigContext'; // <-- IMPORT THIS

function Header() {
  const { user, isAdmin, logout, isAuthenticated } = useAuth();
  const { config, configIsLoading } = useConfig(); // <-- Get Config data

  // --- Clock Logic (වෙනසක් නෑ) ---
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: '2-digit',
      year: 'numeric',
    });
  };

  const storeName = configIsLoading ? "Loading..." : config?.storeName || "POS SYSTEM";

  return (
    <header className="main-header">
      <div className="header-left">
        {isAdmin && (
          <Link to="/settings" className="header-btn">
            <FontAwesomeIcon icon={faCog} /> Settings
          </Link>
        )}
      </div>
      
      <div className="header-title">
        {/* --- DYNAMIC NAME --- */}
        <h2>{storeName}</h2>
        <p>POINT OF SALE SYSTEM</p>
      </div>
      
      <div className="header-right">
        <Link to="/" className="header-btn home-btn-active">
          <FontAwesomeIcon icon={faHome} /> Home
        </Link>
        <div className="datetime">
          <span id="time">{formatTime(currentTime)}</span>
          <span id="date">{formatDate(currentTime)}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
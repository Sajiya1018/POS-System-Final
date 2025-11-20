import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog, faHome } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // <-- Context එක

function Header() {
  // Fix 1 හින්දා, දැන් මේකේ user, isAdmin කියන properties තියෙන්න ඕනෙ
  const { isAdmin } = useAuth(); 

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

  return (
    <header className="main-header">
      <div className="header-left">
        
        {/* --- RBAC: Settings button එක Admin ට විතරක් පෙන්නනවා --- */}
        {isAdmin && (
          <Link to="/settings" className="header-btn">
            <FontAwesomeIcon icon={faCog} /> Settings
          </Link>
        )}
        
      </div>
      
      <div className="header-title">
        <h2>DEERINGS MARKET</h2>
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
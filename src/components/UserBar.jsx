import React from 'react';
import { useAuth } from '../context/AuthContext'; // Context එක
import { Link } from 'react-router-dom'; // Logout වූ පසු redirect කරන්න

// onLogoutClick Prop එක අයින් කළා. දැන් අපි Context එකෙන් කෙලින්ම logout function එක ගන්නවා.
function UserBar({ onPunchOutClick }) {
  const { user, isAuthenticated, logout } = useAuth(); // <-- logout function එක ගත්තා

  if (!isAuthenticated) return null; 

  const displayRole = user.role.charAt(0).toUpperCase() + user.role.slice(1);
  const displayName = user.fullName || user.username;

  // Logout button click කලාම, Session එක clear කරලා login page එකට යනවා
  const handleLogout = () => {
    logout(); // Context එකෙන් session එක clear කරනවා
    window.location.href = '/login'; // Login page එකට යවනවා
  };

  return (
    <div className="user-bar">
      <div className="user-welcome">
        <span>WELCOME,</span>
        <span className="user-name">{displayName}</span>
        <span className="user-role">{displayRole}</span> 
      </div>
      <div className="punch-details">
        <span>Punched in at: <strong>10:44 AM</strong></span> 
        <span>Duration: <strong className="duration">08h 15m 24s</strong></span>
      </div>
      <div className="user-actions">
        {/* Logout button එකට handleLogout function එක දුන්නා */}
        <button className="btn btn-logout-only" onClick={handleLogout}>
          Logout only
        </button>
        {/* Punch out button එකට onPunchOutClick (Home.jsx එකෙන් එන modal open කරන function එක) දුන්නා */}
        <button className="btn btn-punch-out" onClick={onPunchOutClick}>
          Punch out & Logout
        </button>
      </div>
    </div>
  );
}

export default UserBar;
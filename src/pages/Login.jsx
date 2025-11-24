import React, { useState, useEffect } from 'react'; // <-- useEffect add කළා
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import { useConfig } from '../context/ConfigContext'; // <-- Store Config

function Login() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { config, configIsLoading } = useConfig(); // <-- Config Context
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  // --- 1. Clock Logic (Same as Header.jsx) ---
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
  // ---------------------------------------------

  // Redirect Check - Log වෙලා ඉන්නවා නම්, Dashboard එකට යවන්න
  if (isAuthenticated) {
    return <Navigate to="/" replace />; 
  }

  // 2. Login Submit Logic
  const handleContinue = (e) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError("Please enter a username!");
      return;
    }

    navigate('/pin-login', { state: { username: username.toLowerCase() } });
  };

  // 3. Dynamic Store Name
  const storeName = configIsLoading ? "Loading..." : config?.storeName || "DEERINGS MARKET";


  return (
    <div className="setup-container">
      <div className="login-card">
        {/* --- DYNAMIC HEADER --- */}
        <div className="login-header">
          <h2>{storeName}</h2> {/* <-- DYNAMIC STORE NAME */}
          <p>POINT OF SALE SYSTEM</p>
        </div>

        <div className="login-form-container">
          <span>SIGN IN</span>
          <h3>POS System</h3>
          
          <form onSubmit={handleContinue}>
            <div className="form-group" style={{ marginTop: '25px' }}>
              <label htmlFor="username">Username</label>
              <input 
                type="text" 
                id="username" 
                placeholder="Enter your username (e.g. admin or kelly)" 
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError(''); 
                }}
              />
            </div>

            {error && (
              <div style={{ color: 'red', textAlign: 'center', marginTop: '10px', fontSize: '0.9rem' }}>
                {error}
              </div>
            )}

            <button type="submit" className="btn-setup-main" style={{ width: '100%', marginTop: '15px' }}>
              Continue
            </button>
          </form>
        </div>

        {/* --- DYNAMIC CLOCK --- */}
        <div className="time-clock-time" style={{ borderTop: '1px solid #f0f2f7' }}>
          <strong>{formatTime(currentTime)}</strong>
          <span>{formatDate(currentTime)}</span>
        </div>
      </div>
    </div>
  );
}

export default Login;
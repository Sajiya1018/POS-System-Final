import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom'; // <-- Navigate component එක import කළා
import { useAuth } from '../context/AuthContext'; 

function Login() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth(); // Auth status එක ගන්නවා
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  // අපි කලින් දාපු useEffect එක ඉවත් කරනවා (ඒක දැන් ඕනෙ නෑ)
  /*
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true }); 
    }
  }, [isAuthenticated, navigate]);
  */

  // 1. Declarative Redirect Check (මුලින්ම මේක බලනවා)
  if (isAuthenticated) {
    // Log වෙලා නම්, form එක පෙන්නන්නෙ නැතුව Dashboard එකට යනවා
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

  // 3. Render (Log වෙලා නැත්නම් විතරයි මේක render වෙන්නේ)
  return (
    <div className="setup-container">
      <div className="login-card">
        <div className="login-header">
          <h2>DEERINGS MARKET</h2>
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

        <div className="time-clock-time" style={{ borderTop: '1px solid #f0f2f7' }}>
          <strong>04:55:36 PM</strong>
          <span>Monday, September 1, 2025</span>
        </div>
      </div>
    </div>
  );
}

export default Login;
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDeleteLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Context එක

function PinLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth(); // Context login function එක

  // Username එක ගන්නවා
  const username = location.state?.username || 'User';

  const [pin, setPin] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const loginAttempted = useRef(false);

  const handleLogin = useCallback(async (enteredPin) => {
    if (loginAttempted.current) return; // Prevent double submissions
    loginAttempted.current = true;

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username, pin: enteredPin }),
      });

      const data = await response.json();

      if (response.ok) {
        // 1. Context Login (State + Local Storage)
        login(data); 
        
        // 2. Redirect to Dashboard (replace: true දාලා history clean කරනවා)
        setTimeout(() => {
          navigate('/', { replace: true }); 
        }, 200);

      } else {
        // 3. Error handling
        setError(data.message || 'Login Failed');
        setPin(['', '', '', '']);
        setIsLoading(false);
        loginAttempted.current = false;
      }

    } catch (err) {
      console.error("Login Error:", err);
      setError('Server Error. Try again.');
      setPin(['', '', '', '']);
      setIsLoading(false);
      loginAttempted.current = false;
    }
  }, [username, login, navigate]);

  // --- Auto-Login Logic ---
  useEffect(() => {
    if (pin.every(digit => digit !== '')) {
      const finalPin = pin.join('');
      // schedule the login call asynchronously to avoid synchronous setState inside the effect
      const timer = setTimeout(() => handleLogin(finalPin), 0);
      return () => clearTimeout(timer);
    }
  }, [pin, handleLogin]);

  // --- Numpad Handler ---
  const handleNumpadClick = (key) => {
    if (isLoading) return; 

    if (key === 'C') {
      setPin(['', '', '', '']);
      setError('');
      return;
    }

    if (key === 'BS') {
      const newPin = [...pin];
      for (let i = newPin.length - 1; i >= 0; i--) {
        if (newPin[i] !== '') {
          newPin[i] = '';
          setPin(newPin);
          return;
        }
      }
      return;
    }

    const firstEmptyIndex = pin.findIndex(digit => digit === '');
    if (firstEmptyIndex !== -1) {
      const newPin = [...pin];
      newPin[firstEmptyIndex] = key;
      setPin(newPin);
      setError('');
    }
  };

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
          
          <div className="pin-user-display">
            <div className="user-info">
              <strong style={{ textTransform: 'capitalize' }}>{username}</strong>
              <span className="role-badge cashier" style={{ margin: 0 }}>Cashier</span>
            </div>
            <Link to="/login" className="change-user-link">Change User</Link>
          </div>

          {error && (
            <div style={{ color: 'red', textAlign: 'center', marginTop: '10px', fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          {isLoading && (
            <div style={{ color: '#6a5af9', textAlign: 'center', marginTop: '10px', fontSize: '0.9rem' }}>
              Verifying PIN...
            </div>
          )}

          <div className="pin-entry-container">
            <label>Enter Pin</label>
            <div className="pin-boxes">
              <input type="password" value={pin[0]} readOnly />
              <input type="password" value={pin[1]} readOnly />
              <input type="password" value={pin[2]} readOnly />
              <input type="password" value={pin[3]} readOnly />
            </div>
            <p>Use number pad or click button below</p>
          </div>

          <div className="numpad-grid" style={{ marginTop: '20px' }}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button key={num} className="numpad-btn" onClick={() => handleNumpadClick(num.toString())}>{num}</button>
            ))}
            <button className="numpad-btn clear" onClick={() => handleNumpadClick('C')}>C</button>
            <button className="numpad-btn" onClick={() => handleNumpadClick('0')}>0</button>
            <button className="numpad-btn backspace" onClick={() => handleNumpadClick('BS')}>
              <FontAwesomeIcon icon={faDeleteLeft} />
            </button>
          </div>
        </div>

        <div className="time-clock-time" style={{ borderTop: '1px solid #f0f2f7' }}>
          <strong>04:55:36 PM</strong>
          <span>Monday, September 1, 2025</span>
        </div>
      </div>
    </div>
  );
}

export default PinLogin;
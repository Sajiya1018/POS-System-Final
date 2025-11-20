import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle, faSpinner } from '@fortawesome/free-solid-svg-icons';

// This is the new "System" tab page
function SettingsSystem() {
  
  // State for loading button
  const [isChecking, setIsChecking] = useState(false);

  const handleCheckForUpdate = () => {
    setIsChecking(true);
    // Simulate API call
    setTimeout(() => {
      setIsChecking(false);
      alert('You are already on the latest version.'); // Simple alert for now
    }, 2000);
  };

  return (
    <>
      {/* App Version Card */}
      <div className="settings-card">
        <h4>Application Version</h4>
        <div className="settings-row">
          <div className="settings-info">
            <strong>POS Version 1.0.0 (React)</strong>
            <p>You are currently on the latest version.</p>
          </div>
          <div className="settings-action">
            <button 
              className="btn-check-update" 
              onClick={handleCheckForUpdate}
              disabled={isChecking}
            >
              {isChecking ? (
                <FontAwesomeIcon icon={faSpinner} spin />
              ) : (
                'Check for Update'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Danger Zone Card */}
      <div className="settings-card danger-zone">
        <h4>Danger Zone</h4>
        
        {/* Clear Cache */}
        <div className="settings-row">
          <div className="settings-info">
            <strong>Clear Cache</strong>
            <p>Clears all cached application data. This might fix some display issues.</p>
          </div>
          <div className="settings-action">
            <button className="btn-danger-outline">Clear Cache</button>
          </div>
        </div>

        {/* Factory Reset */}
        <div className="settings-row" style={{ marginTop: '15px' }}>
          <div className="settings-info">
            <strong>Factory Reset</strong>
            <p>This will permanently delete ALL data: transactions, inventory, users, and settings. This cannot be undone.</p>
          </div>
          <div className="settings-action">
            <button className="btn-danger-solid">Factory Reset</button>
          </div>
        </div>

      </div>
    </>
  );
}

export default SettingsSystem;
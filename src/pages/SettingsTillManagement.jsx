import React, { useState, useEffect } from 'react';

// --- Bill Input Component (Reusable) ---
function BillInput({ label, billValue, count, onChange }) {
  // 1. Calculate total value (e.g., 20 * 5 = 100)
  const total = (count || 0) * billValue;

  // 2. Handle input change and send only numbers back
  const handleChange = (e) => {
    const newCount = parseInt(e.target.value, 10);
    onChange(billValue, isNaN(newCount) ? 0 : newCount);
  };

  return (
    <div className="bill-input-card">
      <label>{label}</label>
      <input 
        type="number" 
        value={count} 
        onChange={handleChange} 
        placeholder="0" 
      />
      <div className="bill-total">${total.toFixed(2)}</div>
    </div>
  );
}

// --- Main SettingsTillManagement Page Component ---
function SettingsTillManagement() {
  // 1. Toggle එක on/off ද කියලා මතක තියාගන්න State
  const [isEnabled, setIsEnabled] = useState(false);

  // 2. Bill counts (නෝට්ටු ගණන) මතක තියාගන්න State
  const [billCounts, setBillCounts] = useState({
    1: 0,
    5: 0,
    10: 0,
    20: 0,
    50: 0,
    100: 0,
  });

  // 3. Bill count එකක් වෙනස් වුණාම state update කරන function
  const handleCountChange = (billValue, newCount) => {
    setBillCounts(prevCounts => ({
      ...prevCounts,
      [billValue]: newCount,
    }));
  };

  // 4. Total starting cash එක calculate කරනවා
  const totalStartingCash = Object.keys(billCounts).reduce((sum, billValue) => {
    return sum + (billCounts[billValue] * billValue);
  }, 0);

  return (
    <>
      {/* Enable Toggle Section */}
      <div className="settings-card">
        <div className="settings-row">
          <div className="settings-info">
            <strong>Enable Default Till Settings</strong>
            <p>When enabled, the till will automatically start each day with the specified bill counts.</p>
          </div>
          <div className="settings-action">
            {/* Custom Toggle Switch */}
            <label className="switch">
              <input 
                type="checkbox" 
                checked={isEnabled} 
                onChange={() => setIsEnabled(!isEnabled)} 
              />
              <span className="slider round"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Starting Bill Count Section (isEnabled true නම් විතරක් පෙන්නනවා) */}
      {isEnabled && (
        <div className="settings-card">
          <h4>Starting Bill Count</h4>
          <div className="bill-count-grid">
            <BillInput label="$1 Bills" billValue={1} count={billCounts[1]} onChange={handleCountChange} />
            <BillInput label="$5 Bills" billValue={5} count={billCounts[5]} onChange={handleCountChange} />
            <BillInput label="$10 Bills" billValue={10} count={billCounts[10]} onChange={handleCountChange} />
            <BillInput label="$20 Bills" billValue={20} count={billCounts[20]} onChange={handleCountChange} />
            <BillInput label="$50 Bills" billValue={50} count={billCounts[50]} onChange={handleCountChange} />
            <BillInput label="$100 Bills" billValue={100} count={billCounts[100]} onChange={handleCountChange} />
          </div>
          
          <div className="total-starting-cash">
            <strong>Total Starting Cash</strong>
            <strong>${totalStartingCash.toFixed(2)}</strong>
          </div>
        </div>
      )}

      {/* Save Button */}
      <button className="btn-save-settings">Save Settings</button>
    </>
  );
}

export default SettingsTillManagement;
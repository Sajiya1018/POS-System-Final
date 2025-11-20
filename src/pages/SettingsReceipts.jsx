import React, { useState } from 'react';

// Reusable Toggle Row Component
function ToggleSetting({ label, description, isEnabled, onToggle }) {
  return (
    <div className="settings-row" style={{ borderBottom: '1px solid #f0f2f7', paddingBottom: '15px', marginBottom: '15px' }}>
      <div className="settings-info">
        <strong>{label}</strong>
        <p>{description}</p>
      </div>
      <div className="settings-action">
        <label className="switch">
          <input 
            type="checkbox" 
            checked={isEnabled} 
            onChange={onToggle} 
          />
          <span className="slider round"></span>
        </label>
      </div>
    </div>
  );
}

// This is the new "Receipts" tab page
function SettingsReceipts() {
  // States for each toggle
  const [autoPrint, setAutoPrint] = useState(true);
  const [showLogo, setShowLogo] = useState(true);
  const [showBarcode, setShowBarcode] = useState(true);
  const [showTax, setShowTax] = useState(true);

  return (
    <>
      <div className="settings-card">
        <h4>Receipt Printing</h4>
        
        <ToggleSetting 
          label="Auto-print after sale"
          description="Automatically print a receipt after every completed transaction."
          isEnabled={autoPrint}
          onToggle={() => setAutoPrint(!autoPrint)}
        />

        <h4>Receipt Content</h4>
        
        <ToggleSetting 
          label="Show Store Logo"
          description="Display your store logo at the top of the receipt."
          isEnabled={showLogo}
          onToggle={() => setShowLogo(!showLogo)}
        />
        
        <ToggleSetting 
          label="Show Transaction Barcode"
          description="Include a scannable barcode for the transaction ID at the bottom."
          isEnabled={showBarcode}
          onToggle={() => setShowBarcode(!showBarcode)}
        />

        <ToggleSetting 
          label="Show Tax Details"
          description="Display a detailed breakdown of taxes (e.g., Tax 6%) on the receipt."
          isEnabled={showTax}
          onToggle={() => setShowTax(!showTax)}
        />
        
        {/* We can add more settings here later */}

      </div>

      {/* Save Button */}
      <button className="btn-save-settings">Save Settings</button>
    </>
  );
}

export default SettingsReceipts;
import React, { useState, useEffect } from 'react';
import { useConfig } from '../context/ConfigContext'; // <-- Import Config Context

// Global API URL
// Local Development වලදී localhost:5000 පාවිච්චි කරනවා
const API_URL = 'http://localhost:5000'; 

// --- Initial State for Form ---
const initialFormData = {
  storeName: '', phoneNumber: '', taxRate: 0.00, addressLine1: '', city: '',
  state: '', zipcode: '', receiptHeader: '', receiptFooter: ''
};


function SettingsStoreInfo() {
  const { config, configIsLoading, updateConfig } = useConfig(); // <-- updateConfig function එක ගත්තා

  const [formData, setFormData] = useState(initialFormData);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // 1. Fetch data on load (GET /api/store)
  useEffect(() => {
    // config already loaded by Context, we use it to initialize form
    if (!configIsLoading && config) {
        setFormData(config);
        setIsLoading(false);
    }
  }, [configIsLoading, config]); 

  // 2. Handle Input Changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  // 3. Handle Form Submission (PUT /api/store)
  const handleSaveSettings = async () => {
    setIsSaving(true);
    setSaveMessage('');
    
    // Simple Validation
    if (!formData.storeName || !formData.taxRate) {
        setSaveMessage('Error: Store Name and Tax Rate are required.');
        setIsSaving(false);
        return;
    }

    try {
      const response = await fetch(`${API_URL}/api/store`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const updatedData = await response.json(); // Backend එකෙන් එන updated object එක ගන්නවා
        
        // 4. Global State Update: Header එක refresh නොකර update වෙනවා
        updateConfig(updatedData); 

        setSaveMessage('✅ Settings saved successfully!');
      } else {
        setSaveMessage('❌ Failed to save settings.');
      }
    } catch (error) {
      setSaveMessage('❌ Network Error. Could not connect to API.');
    } finally {
      setIsSaving(false);
    }
  };


  if (isLoading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading Store Settings...</div>;
  }

  return (
    <>
      <div className="settings-card">
        <form className="add-user-form" style={{ gridTemplateColumns: '1fr 1fr', gap: '25px' }} onSubmit={(e) => { e.preventDefault(); handleSaveSettings(); }}>
          
          {/* Column 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4>Basic Information</h4>
            <div className="form-group">
              <label htmlFor="storeName">Store Name *</label>
              <input type="text" id="storeName" placeholder="Eg. Walmart Detroit" value={formData.storeName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input type="tel" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="taxRate">Tax Rate (%) *</label>
              <input type="number" id="taxRate" step="0.01" value={formData.taxRate} onChange={handleChange} />
            </div>

            <h4>Address</h4>
            <div className="form-group">
              <label htmlFor="addressLine1">Address Line 1 *</label>
              <input type="text" id="addressLine1" value={formData.addressLine1} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="zipcode">Zipcode *</label>
              <input type="text" id="zipcode" value={formData.zipcode} onChange={handleChange} />
            </div>
            <div className="form-row">
              <div className="form-group"><label htmlFor="city">City *</label><input type="text" id="city" value={formData.city} onChange={handleChange} /></div>
              <div className="form-group"><label htmlFor="state">State *</label><input type="text" id="state" value={formData.state} onChange={handleChange} /></div>
            </div>
          </div>

          {/* Column 2 (Receipt Settings) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4>Receipt Settings</h4>
            <div className="form-group">
              <label htmlFor="receiptHeader">Receipt Header Text</label>
              <textarea id="receiptHeader" rows="5" value={formData.receiptHeader} onChange={handleChange} style={{ minHeight: '100px' }}></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="receiptFooter">Receipt Footer Text</label>
              <textarea id="receiptFooter" rows="5" value={formData.receiptFooter} onChange={handleChange} style={{ minHeight: '100px' }}></textarea>
            </div>
          </div>

        </form>
      </div>
      
      {/* Save Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
        <div style={{ color: saveMessage.startsWith('✅') ? 'green' : 'red', fontWeight: 500 }}>
            {saveMessage}
        </div>
        <button className="btn-save-settings" onClick={handleSaveSettings} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </>
  );
}

export default SettingsStoreInfo;
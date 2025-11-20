import React from 'react';

// This is the new "Store Info" tab page
function SettingsStoreInfo() {
  return (
    <>
      <div className="settings-card">
        {/* We reuse the form styles from the setup & user pages */}
        <form className="add-user-form" style={{ gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
          
          {/* Column 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4>Basic Information</h4>
            <div className="form-group">
              <label htmlFor="store-name">Store Name *</label>
              <input type="text" id="store-name" placeholder="Eg. Walmart Detroit" />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input type="tel" id="phone" />
            </div>
            <div className="form-group">
              <label htmlFor="tax-rate">Tax Rate (%) *</label>
              <input type="number" id="tax-rate" placeholder="0.00" />
            </div>

            <h4>Address</h4>
            <div className="form-group">
              <label htmlFor="address1">Address Line 1 *</label>
              <input type="text" id="address1" placeholder="Eg. Shop No.5, Market Road" />
            </div>
            <div className="form-group">
              <label htmlFor="address2">Suit/Apt./Unit (optional)</label>
              <input type="text" id="address2" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input type="text" id="city" />
              </div>
              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input type="text" id="state" />
              </div>
              <div className="form-group">
                <label htmlFor="zip">Zipcode *</label>
                <input type="text" id="zip" />
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4>Receipt Settings</h4>
            <div className="form-group">
              <label htmlFor="receipt-header">Receipt Header Text</label>
              <textarea id="receipt-header" rows="5" style={{ minHeight: '100px' }}></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="receipt-footer">Receipt Footer Text</label>
              <textarea id="receipt-footer" rows="5" style={{ minHeight: '100px' }}></textarea>
            </div>
          </div>

        </form>
      </div>

      {/* Save Button */}
      <button className="btn-save-settings">Save Settings</button>
    </>
  );
}

export default SettingsStoreInfo;
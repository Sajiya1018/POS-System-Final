import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';

// --- Step 1: Store Info Form ---
function StoreInfoForm({ onNext }) {
  return (
    <>
      {/* Form Fields from both screenshots */}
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

      <h4>Receipt Settings</h4>
      <div className="form-group">
        <label htmlFor="receipt-header">Receipt Header Text</label>
        <textarea id="receipt-header" rows="3"></textarea>
      </div>
      <div className="form-group">
        <label htmlFor="receipt-footer">Receipt Footer Text</label>
        <textarea id="receipt-footer" rows="3"></textarea>
      </div>
      
      <button type="button" className="btn-setup-main" onClick={onNext}>
        Continue to Admin Setup
      </button>
    </>
  );
}

// --- Step 2: Admin Account Form ---
function AdminAccountForm({ onBack }) {
  return (
    <>
      <h4>Administrator Account</h4>
      <p className="setup-description">This account will have full access to manage users, inventory and all system settings.</p>

      <div className="form-group">
        <label htmlFor="admin-user">Username *</label>
        <input type="text" id="admin-user" defaultValue="admin" />
      </div>
      <div className="form-group">
        <label htmlFor="admin-name">Full Name *</label>
        <input type="text" id="admin-name" defaultValue="Store Administrator" />
      </div>
      <div className="form-group">
        <label htmlFor="admin-pass">Password *</label>
        <input type="password" id="admin-pass" placeholder="Enter a secure password" />
      </div>
      <div className="form-group">
        <label htmlFor="admin-pass-confirm">Confirm Password *</label>
        <input type="password" id="admin-pass-confirm" placeholder="Re-enter password" />
      </div>

      <div className="alert-warning">
        <strong>Important:</strong> Please save these credentials in a secure location. You will need them to login and manage the system.
      </div>

      <div className="setup-footer-buttons">
        <button type="button" className="btn-setup-secondary" onClick={onBack}>Back</button>
        <button type="button" className="btn-setup-main">Complete Setup</button>
      </div>
    </>
  );
}


// --- Main StoreSetup Page Component ---
function StoreSetup() {
  // 1. Current step (1 or 2) මතක තියාගන්න State
  const [step, setStep] = useState(1);

  return (
    <div className="setup-container">
      <div className="setup-card">
        <h2 className="setup-title">Store Setup</h2>
        <p className="setup-welcome">Welcome! Please setup your store to get started!</p>

        {/* Stepper */}
        <div className="stepper">
          <div className={`step ${step === 1 ? 'active' : 'complete'}`}>
            <div className="step-icon">
              {step > 1 ? <FontAwesomeIcon icon={faCheckCircle} /> : '01'}
            </div>
            <span>Store Info</span>
          </div>
          <div className="stepper-line"></div>
          <div className={`step ${step === 2 ? 'active' : ''}`}>
            <div className="step-icon">02</div>
            <span>Admin Account</span>
          </div>
        </div>

        {/* Form Area */}
        <div className="setup-form-area">
          {/* Step 1 පෙන්නනවා */}
          {step === 1 && <StoreInfoForm onNext={() => setStep(2)} />}
          
          {/* Step 2 පෙන්නනවා */}
          {step === 2 && <AdminAccountForm onBack={() => setStep(1)} />}
        </div>
      </div>
    </div>
  );
}

export default StoreSetup;
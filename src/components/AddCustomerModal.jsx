import React, { useState } from 'react';
import Modal from './Modal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

const API_URL = 'http://localhost:5000'; // Local Backend Server Address

function AddCustomerModal({ isOpen, onClose, onCustomerAdded }) {
  const [formData, setFormData] = useState({ fullName: '', phoneNumber: '', email: '', address: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    if (!formData.fullName || !formData.phoneNumber) {
        setError('Full Name and Mobile Phone are required.');
        setIsSubmitting(false);
        return;
    }

    try {
      const response = await fetch(`${API_URL}/api/customers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const contentType = response.headers.get('content-type') || '';
      let data = {};
      
      if (contentType.includes('application/json')) {
        try {
          data = await response.json();
        } catch {
          console.error('Failed to parse JSON response');
          data = { message: 'Server returned invalid response' };
        }
      } else {
        console.error('Backend did not return JSON, status:', response.status);
        data = { message: 'Server is not responding correctly. Please check if backend is running.' };
      }

      if (response.ok) {
        onCustomerAdded(data); 
        alert(`Customer ${data.fullName} added successfully!`);
        onClose();
      } else {
        setError(data.message || 'Failed to add customer. Check if phone number is unique.');
      }
    } catch (error) {
      console.error('AddCustomerModal error:', error);
      setError('Network error. Could not reach server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Customer">
      <form className="modal-form" onSubmit={handleSubmit}>
        {error && <p style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>{error}</p>}
        
        {/* --- INPUTS: Two-Column Grid --- */}
        <div className="customer-form-grid"> 
            
            <div className="form-group grid-span-2"> {/* Full Name - Spans two columns */}
              <label htmlFor="fullName">Full Name *</label>
              <input type="text" id="fullName" value={formData.fullName} onChange={handleChange} placeholder="Customer full name" />
            </div>

            <div className="form-group"> {/* Mobile Phone - 1st Column */}
              <label htmlFor="phoneNumber">Mobile Phone *</label>
              <input type="tel" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="e.g. 0771234567" />
            </div>
            <div className="form-group"> {/* Email - 2nd Column */}
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="optional email" />
            </div>
            
            <div className="form-group grid-span-2"> {/* Address - Spans two columns */}
              <label htmlFor="address">Address</label>
              <textarea id="address" value={formData.address} onChange={handleChange} rows="2" placeholder="optional address"></textarea>
            </div>
        </div>
        {/* --------------------------------- */}

        <div className="modal-footer">
          <button type="button" className="btn-modal-cancel" onClick={onClose} disabled={isSubmitting}>Cancel</button>
          <button type="submit" className="btn-modal-save" disabled={isSubmitting}>
            {isSubmitting ? <FontAwesomeIcon icon={faSpinner} spin /> : 'Create Customer'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default AddCustomerModal;
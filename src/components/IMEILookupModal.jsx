import React, { useState } from 'react';
import Modal from './Modal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faSpinner, faTimes } from '@fortawesome/free-solid-svg-icons';

function IMEILookupModal({ isOpen, onClose }) {
  const [imei, setImei] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null); // Result data

  const handleLookup = (e) => {
    e.preventDefault();
    if (imei.length < 15) {
        setResult({ status: 'error', message: 'IMEI must be 15 digits.' });
        return;
    }
    
    setIsLoading(true);
    setResult(null);

    // --- Placeholder API Check ---
    setTimeout(() => {
        setIsLoading(false);
        if (imei === '000000000000000') {
            setResult({ status: 'found', model: 'iPhone 13 Pro', serviceStatus: 'Warranty Expired', customer: 'Kelly Smith' });
        } else {
            setResult({ status: 'not-found', message: 'No match found in service history or inventory.' });
        }
    }, 1500);
  };

  // Status Colors
  const statusColor = result?.status === 'found' ? '#28a745' : '#e74c3c';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="IMEI Lookup Utility">
      <div style={{ padding: '0 25px 25px' }}>
        <form onSubmit={handleLookup}>
          <div className="form-group" style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              placeholder="Enter 15-digit IMEI or Serial" 
              value={imei}
              onChange={(e) => setImei(e.target.value)}
              disabled={isLoading}
              maxLength="15"
              style={{ flexGrow: 1 }}
            />
            <button type="submit" className="btn-confirm-user" disabled={isLoading} style={{ width: '80px', backgroundColor: '#6a5af9' }}>
              {isLoading ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faSearch} />}
            </button>
          </div>
        </form>

        {/* Results Area */}
        <div style={{ marginTop: '20px', minHeight: '150px', border: '1px solid #eee', borderRadius: '8px', padding: '20px', backgroundColor: '#f8f9fa' }}>
            {isLoading && <p style={{ textAlign: 'center', color: '#6a5af9' }}>Searching...</p>}
            
            {result && result.status === 'error' && <p style={{ color: 'red' }}>Error: {result.message}</p>}

            {result && result.status === 'found' && (
                <div style={{ border: `1px solid ${statusColor}`, padding: '15px', borderRadius: '6px', backgroundColor: '#fff', color: statusColor }}>
                    <p style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '10px' }}>DEVICE FOUND</p>
                    <p>Model: <strong>{result.model}</strong></p>
                    <p>Customer: <strong>{result.customer}</strong></p>
                    <p>Status: <strong style={{ color: '#ff9f43' }}>{result.serviceStatus}</strong></p>
                </div>
            )}
            
            {result && result.status === 'not-found' && (
                <p style={{ textAlign: 'center', color: '#e74c3c', padding: '20px' }}>
                    <FontAwesomeIcon icon={faTimes} /> IMEI not found in system records.
                </p>
            )}
        </div>
      </div>
      
      <div className="modal-footer" style={{ borderTop: 'none', justifyContent: 'center' }}>
          <button className="btn-modal-cancel" onClick={onClose}>Done</button>
      </div>
    </Modal>
  );
}

export default IMEILookupModal;
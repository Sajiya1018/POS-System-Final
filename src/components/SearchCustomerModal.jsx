import React, { useState } from 'react';
import Modal from './Modal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faSpinner, faUserPlus } from '@fortawesome/free-solid-svg-icons';

const API_URL = 'http://localhost:5000'; 

function SearchCustomerModal({ isOpen, onClose, onCustomerSelect, onGoToAddCustomer }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.length < 3) {
      setError('Enter at least 3 digits/characters.');
      return;
    }

    setIsLoading(true);
    setError('');
    setResults([]);

    try {
      // API call to search customers
      const response = await fetch(`${API_URL}/api/customers/search?phone=${searchQuery}`);
      const contentType = response.headers.get('content-type') || '';
      let data = [];

      if (contentType.includes('application/json')) {
        try {
          data = await response.json();
        } catch {
          console.error('Failed to parse JSON response');
          setError('Server returned invalid response');
          setIsLoading(false);
          return;
        }
      } else {
        console.error('Backend did not return JSON, status:', response.status);
        setError('Server is not responding correctly. Please check if backend is running.');
        setIsLoading(false);
        return;
      }

      if (response.ok) {
        setResults(data);
      } else {
        setError(data.message || 'Failed to search customers.');
      }
    } catch (error) {
      console.error('SearchCustomerModal error:', error);
      setError('Network error during search.');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Custom Styles for Results
  const resultItemStyle = { 
    padding: '15px', 
    borderBottom: '1px solid #f8f9fa', 
    cursor: 'pointer', 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    transition: 'background-color 0.2s ease'
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Search Customer">
      <form className="modal-form" onSubmit={handleSearch}>
        
        {/* Search Input */}
        <div className="form-group" style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="Search by Phone Number (07...)" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            disabled={isLoading}
            style={{ flexGrow: 1 }}
          />
          <button type="submit" className="btn-modal-save" disabled={isLoading}>
            {isLoading ? <FontAwesomeIcon icon={faSpinner} spin /> : <FontAwesomeIcon icon={faSearch} />}
          </button>
        </div>

        {/* Error/Instruction */}
        {error && <p style={{ color: 'red', textAlign: 'center', fontSize: '0.9rem' }}>{error}</p>}
        
        {/* Search Results Display */}
        {results.length > 0 && (
          <div className="search-results-list" style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #eee', borderRadius: '8px', marginTop: '10px' }}>
            {results.map(customer => (
              <div 
                key={customer._id} 
                style={resultItemStyle}
                // We add the onClick handler to the button inside
              >
                <div>
                  <strong>{customer.fullName}</strong>
                  <p style={{ margin: '3px 0 0', color: '#007bff' }}>{customer.phoneNumber}</p>
                </div>
                {/* --- FINAL LOGIC: Clicking this button selects the customer --- */}
                <button 
                    type="button" 
                    onClick={() => onCustomerSelect(customer)}
                    style={{ color: '#28a745', background: '#eaf7ec', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Select
                </button>
              </div>
            ))}
          </div>
        )}

        {/* No Results Option */}
        {results.length === 0 && !isLoading && searchQuery.length > 3 && (
          <p style={{ textAlign: 'center', color: '#555', marginTop: '10px' }}>
            No customers found. 
            <button type="button" onClick={onGoToAddCustomer} style={{ background: 'none', border: 'none', color: '#6a5af9', textDecoration: 'underline', cursor: 'pointer', marginLeft: '5px' }}>
              <FontAwesomeIcon icon={faUserPlus} /> Add New Customer
            </button>
          </p>
        )}

        {/* Footer */}
        <div className="modal-footer" style={{ borderTop: 'none', marginTop: '10px' }}>
          <button type="button" className="btn-modal-cancel" onClick={onClose}>Done</button>
        </div>
      </form>
    </Modal>
  );
}

export default SearchCustomerModal;
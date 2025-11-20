import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListUl, faSyncAlt, faTimesCircle, faXmark } from '@fortawesome/free-solid-svg-icons';

function ActiveTillModal({ onClose }) {
  
  // 1. Till Data State (දැන් මේවා වෙනස් කරන්න පුළුවන්)
  const [tillStats, setTillStats] = useState({
    cash: 875.00,
    inAmount: 20.00,
    outAmount: 20.00,
    net: 0.00
  });

  // 2. Reset Button Function
  const handleReset = () => {
    // User ගෙන් confirm කරගන්නවා
    if (window.confirm("Are you sure you want to reset the Till counts to $0.00?")) {
      setTillStats({
        cash: 0.00,
        inAmount: 0.00,
        outAmount: 0.00,
        net: 0.00
      });
    }
  };

  // 3. Details Button Function
  const handleDetails = () => {
    alert("Opening detailed Transaction History... (Feature coming soon!)");
    // මෙතනින් අපිට 'Transactions' page එකට redirect කරන්නත් පුළුවන්
    // window.location.href = '/transactions'; 
  };

  return (
    <div className="modal-overlay" style={{ display: 'flex' }}>
      <div className="modal-content" style={{ maxWidth: '900px', backgroundColor: '#f8f9fa' }}>
        
        <div className="modal-header">
          <h2>Active Till</h2>
          <button className="btn-close-modal" onClick={onClose}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="modal-body" style={{ padding: '25px' }}>
          
          {/* Stats Grid */}
          <div className="till-stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
            
            {/* Cash Card */}
            <div className="till-stat-card" style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid #e9ecef', textAlign: 'center' }}>
              <span style={{ color: '#666', fontSize: '0.9rem' }}>Cash</span>
              <h3 style={{ fontSize: '2rem', color: '#6a5af9', margin: '10px 0' }}>
                ${tillStats.cash.toFixed(2)}
              </h3>
            </div>

            {/* In Card */}
            <div className="till-stat-card" style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid #e9ecef', textAlign: 'center' }}>
              <span style={{ color: '#666', fontSize: '0.9rem' }}>In</span>
              <h3 style={{ fontSize: '2rem', color: '#28a745', margin: '10px 0' }}>
                + ${tillStats.inAmount.toFixed(2)}
              </h3>
            </div>

            {/* Out Card */}
            <div className="till-stat-card" style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid #e9ecef', textAlign: 'center' }}>
              <span style={{ color: '#666', fontSize: '0.9rem' }}>Out</span>
              <h3 style={{ fontSize: '2rem', color: '#e74c3c', margin: '10px 0' }}>
                - ${tillStats.outAmount.toFixed(2)}
              </h3>
            </div>

            {/* Net Card */}
            <div className="till-stat-card" style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', border: '1px solid #e9ecef', textAlign: 'center' }}>
              <span style={{ color: '#666', fontSize: '0.9rem' }}>Net</span>
              <h3 style={{ fontSize: '2rem', color: '#2c3e50', margin: '10px 0' }}>
                + ${tillStats.net.toFixed(2)}
              </h3>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="till-actions" style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
            
            <button 
              className="btn-till-action-lg" 
              style={{ backgroundColor: '#6a5af9', color: '#fff', padding: '12px 25px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}
              onClick={handleDetails}
            >
              <FontAwesomeIcon icon={faListUl} /> Details
            </button>
            
            <button 
              className="btn-till-action-lg warning" 
              style={{ backgroundColor: '#ffc107', color: '#333', padding: '12px 25px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }}
              onClick={handleReset}
            >
              <FontAwesomeIcon icon={faSyncAlt} /> Reset
            </button>
            
            <button 
              className="btn-till-action-lg danger" 
              style={{ backgroundColor: '#e74c3c', color: '#fff', padding: '12px 25px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem' }} 
              onClick={onClose}
            >
              <FontAwesomeIcon icon={faTimesCircle} /> Close
            </button>
            
          </div>

        </div>
      </div>
    </div>
  );
}

export default ActiveTillModal;
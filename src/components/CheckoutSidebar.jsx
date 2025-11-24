import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faUserPlus, faSearch, faHeadset, faTimes, faIdCard } from '@fortawesome/free-solid-svg-icons';

function CheckoutSidebar({ totalItems = 0, subtotal = 0, tax = 0, onCheckout, onAddCustomerClick, onSearchCustomerClick, onServiceRepairClick, onClearCustomer, selectedCustomer }) {
  const total = (subtotal || 0) + (tax || 0);

  return (
    <aside className="pos-sidebar">
      {/* --- 1. Customer Information/Actions --- */}
      {/* Aesthetic Card Container */}
      <div className="customer-info-card" style={{ padding: '15px 20px', borderBottom: '1px solid #eee', backgroundColor: selectedCustomer ? '#eaf7ec' : '#fff' }}>
        {selectedCustomer ? (
          // Customer කෙනෙක් select වෙලා නම්
          <div style={{ padding: '5px 0' }}>
            <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 600 }}>CUSTOMER:</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '5px' }}>
              <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#28a745' }}>{selectedCustomer.fullName}</h4>
              <button onClick={() => onClearCustomer && onClearCustomer()} style={{ background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer' }}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            <p style={{ margin: '3px 0 0', fontSize: '0.9rem', color: '#888' }}>{selectedCustomer.phoneNumber}</p>
          </div>
        ) : (
          // Customer කෙනෙක් select වෙලා නැත්නම් (BIG PURPLE BUTTON)
          <button className="btn-add-customer" onClick={() => onAddCustomerClick && onAddCustomerClick()} style={{ width: '100%', padding: '12px', backgroundColor: '#6a5af9', border: 'none', color: '#fff', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: 600 }}>
            <FontAwesomeIcon icon={faUserPlus} style={{ marginRight: '8px' }} /> Add Customer
          </button>
        )}
      </div>

      {/* --- 2. Mobile Shop Quick Actions --- */}
      <div className="quick-actions-grid" style={{ padding: '15px 20px', gridTemplateColumns: '1fr' }}>
        
        {/* Buttons for Search, Service, IMEI Lookup */}
        <button className="quick-action-btn" onClick={() => onSearchCustomerClick && onSearchCustomerClick()} style={{ border: '1px solid #ddd', backgroundColor: '#fff', marginBottom: '10px' }}>
          <FontAwesomeIcon icon={faSearch} style={{ color: '#007bff' }} /> Search Customer
        </button>
        
        <button className="quick-action-btn" onClick={() => onServiceRepairClick && onServiceRepairClick()} style={{ border: '1px solid #ddd', backgroundColor: '#fff', marginBottom: '10px' }}>
          <FontAwesomeIcon icon={faHeadset} style={{ color: '#ff9f43' }} /> Service/Repair
        </button>
        
        <button className="quick-action-btn" onClick={() => alert("IMEI Lookup logic needed.")} style={{ border: '1px solid #ddd', backgroundColor: '#fff' }}>
          <FontAwesomeIcon icon={faIdCard} style={{ color: '#2c3e50' }} /> IMEI Lookup
        </button>
        
      </div>

      {/* --- 3. Order Summary (Reusable CSS) --- */}
      <div className="order-summary" style={{ marginTop: 'auto' }}>
        <div className="summary-row"><span>Total Items :</span><span>{totalItems}</span></div>
        <div className="summary-row"><span>Subtotal :</span><span>${(subtotal || 0).toFixed(2)}</span></div>
        <div className="summary-row"><span>Tax (6%) :</span><span>${(tax || 0).toFixed(2)}</span></div>
        <hr className="summary-divider" />
        <div className="summary-row total-row"><span>Total :</span><span>${total.toFixed(2)}</span></div>
        <button className="btn-checkout-total" onClick={onCheckout}>
          <FontAwesomeIcon icon={faShoppingCart} /> Checkout
        </button>
      </div>
    </aside>
  );
}

export default CheckoutSidebar;
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoneyBillWave, faCreditCard } from '@fortawesome/free-solid-svg-icons'; // Example icons

function ReportFinancial() {
  return (
    <div className="report-content-area">
      {/* Filters */}
      <div className="report-filters">
        <div className="filter-group">
          <div className="filter-dropdown">
            <label>Date</label>
            <select>
              <option>Today</option>
              <option>Yesterday</option>
            </select>
          </div>
        </div>
        <div>{/* Empty div for spacing */}</div>
      </div>

      {/* Financial Summary Cards */}
      <div className="report-summary-grid" style={{ gridTemplateColumns: '1.5fr 1fr 1fr', gap: '25px' }}>
        <div className="report-stat-card primary">
          <span>Total Revenue</span>
          <h3>$671.30</h3>
        </div>
        <div className="report-stat-card">
          <span>Tax Collected</span>
          <h3>$78.53</h3>
        </div>
        <div className="report-stat-card">
          <span>Transactions</span>
          <h3>23</h3>
        </div>
      </div>

      {/* Payment Methods Section */}
      <div className="report-content-box">
        <h4>Payment Methods</h4>
        <div className="payment-methods-grid">
          <div className="payment-card">
            <div className="payment-info">
              <span>Cash</span>
              <h3>$450.48</h3>
            </div>
            <div className="payment-icon">
              <FontAwesomeIcon icon={faMoneyBillWave} style={{ color: '#2ecc71' }} />
            </div>
          </div>
          <div className="payment-card">
            <div className="payment-info">
              <span>Credit Card</span>
              <h3>$120.53</h3>
            </div>
            <div className="payment-icon">
              <FontAwesomeIcon icon={faCreditCard} style={{ color: '#9b59b6' }} />
            </div>
          </div>
          <div className="payment-card">
            <div className="payment-info">
              <span>Debit Card</span>
              <h3>$100.36</h3>
            </div>
            <div className="payment-icon">
              <FontAwesomeIcon icon={faCreditCard} style={{ color: '#e67e22' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportFinancial;
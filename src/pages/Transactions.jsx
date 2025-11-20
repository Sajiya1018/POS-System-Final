import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faSync, faArrowsRotate, faBoxOpen, faSackDollar, faCalculator } from '@fortawesome/free-solid-svg-icons';

function Transactions() {
  return (
    // We reuse .inventory-layout for the white background container
    <div className="inventory-layout" style={{ marginTop: '20px' }}>
      
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Transactions</h1>
          <div className="inventory-tabs date-filter-tabs">
            <button className="tab-btn active">Today</button>
            <button className="tab-btn">Yesterday</button>
            <button className="tab-btn">Last Week</button>
            <button className="tab-btn">Last Month</button>
            <button className="tab-btn">YTD</button>
            <button className="tab-btn">All Time</button>
          </div>
        </div>
        <div className="page-header-right">
          <button className="btn-refresh"><FontAwesomeIcon icon={faSync} /> Refresh</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="transactions-summary-cards">
        <div className="stat-card" style={{ background: 'linear-gradient(95deg, #f0f4ff 0%, #e6e8ff 100%)' }}>
          <div className="stat-info">
            <span>Total Transactions</span>
            <h3>10</h3>
          </div>
          <div className="stat-icon">
            <FontAwesomeIcon icon={faArrowsRotate} style={{ color: '#6a5af9' }} />
          </div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(95deg, #fef6e7 0%, #fdecdb 100%)' }}>
          <div className="stat-info">
            <span>Items Sold</span>
            <h3>24</h3>
          </div>
          <div className="stat-icon">
            <FontAwesomeIcon icon={faBoxOpen} style={{ color: '#ff9f43' }} />
          </div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(95deg, #f0fff3 0%, #e8f9e6 100%)' }}>
          <div className="stat-info">
            <span>Total Revenue</span>
            <h3>$983.26</h3>
          </div>
          <div className="stat-icon">
            <FontAwesomeIcon icon={faSackDollar} style={{ color: '#28a745' }} />
          </div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(95deg, #f2f7ff 0%, #e8f1ff 100%)' }}>
          <div className="stat-info">
            <span>Total Tax</span>
            <h3>$55.66</h3>
          </div>
          <div className="stat-icon">
            <FontAwesomeIcon icon={faCalculator} style={{ color: '#007bff' }} />
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="inventory-table-container" style={{ marginTop: '25px' }}>
        <table className="inventory-table transactions-table">
          <thead>
            <tr>
              <th>ID <FontAwesomeIcon icon={faCaretDown} /></th>
              <th>Date <FontAwesomeIcon icon={faCaretDown} /></th>
              <th>Time <FontAwesomeIcon icon={faCaretDown} /></th>
              <th>Items <FontAwesomeIcon icon={faCaretDown} /></th>
              <th>Total <FontAwesomeIcon icon={faCaretDown} /></th>
              <th>Payment <FontAwesomeIcon icon={faCaretDown} /></th>
              <th>User</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Sample Row */}
            <tr>
              <td>#18646</td>
              <td>Aug 31, 2025</td>
              <td>09:43 PM</td>
              <td>2</td>
              <td>$115.45</td>
              <td>Cash</td>
              <td>kelly</td>
              <td>
                <button className="btn-view">View</button>
                <button className="btn-receipt">Receipt</button>
              </td>
            </tr>
            {/* Add more rows as needed */}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Transactions;
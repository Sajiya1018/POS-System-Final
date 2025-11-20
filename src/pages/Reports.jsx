import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartBar } from '@fortawesome/free-solid-svg-icons';

// This is NOW just the "Sales" report content
function Reports() {
  return (
    <div className="report-content-area">
      {/* Filters (Sub-tabs) */}
      <div className="report-filters">
        <div className="inventory-tabs date-filter-tabs">
          <button className="tab-btn">Daily</button>
          <button className="tab-btn active">Monthly</button>
          <button className="tab-btn">Weekly</button>
          <button className="tab-btn">Year to Date</button>
        </div>
        <div className="filter-dropdown">
          <label>Month</label>
          <select>
            <option>August 2025</option>
          </select>
        </div>
      </div>

      {/* Sales Summary Cards */}
      <div className="report-summary-grid">
        {/* ... Cards ... */}
        <div className="report-stat-card primary">
            <span>Total Revenue</span>
            <h3>$739,717.96</h3>
          </div>
          <div className="report-stat-card">
            <span>Total Transactions</span>
            <h3>2,142</h3>
          </div>
          <div className="report-stat-card">
            <span>Items Sold</span>
            <h3>15,345</h3>
          </div>
          <div className="report-stat-card">
            <span>Average Daily Sales</span>
            <h3>$23,861.87</h3>
          </div>
          <div className="report-stat-card">
            <span>Average Transaction</span>
            <h3>$345.34</h3>
          </div>
      </div>

      {/* Best / Worst Day Cards */}
      <div className="best-worst-grid">
        {/* ... Cards ... */}
        <div className="highlight-card best">
            <span>Best Day</span>
            <h3>$109,936.34</h3>
            <p>August 31, 2025</p>
          </div>
          <div className="highlight-card worst">
            <span>Worst Day</span>
            <h3>$23,358.92</h3>
            <p>August 14, 2025</p>
          </div>
      </div>

      {/* Chart Area */}
      <div className="chart-container">
        <h4>Daily Sales Trend</h4>
        <div className="chart-placeholder">
          <FontAwesomeIcon icon={faChartBar} style={{ fontSize: '3rem', marginBottom: '15px' }} />
          <p>(Chart.js or another library will be added here later)</p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
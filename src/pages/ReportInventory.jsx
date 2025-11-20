import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSync } from '@fortawesome/free-solid-svg-icons';

function ReportInventory() {
  return (
    <div className="report-content-area">
      {/* Filters */}
      <div className="report-filters">
        {/* This page doesn't have sub-tabs, so we just have an empty left side */}
        <div></div>
        <button className="btn-refresh" style={{ fontSize: '0.95rem' }}>
          <FontAwesomeIcon icon={faSync} /> Refresh
        </button>
      </div>

      {/* Inventory Summary Cards */}
      <div className="report-summary-grid" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        <div className="report-stat-card">
          <span>Total Inventory Value</span>
          <h3>$211,260.86</h3>
          <p className="card-sub-text">Cost: $140,835.96</p>
        </div>
        <div className="report-stat-card">
          <span>Total Items</span>
          <h3>73</h3>
          <p className="card-sub-text">4,038 units</p>
        </div>
        <div className="report-stat-card">
          <span>Average Margin</span>
          <h3>33.3%</h3>
          <p className="card-sub-text">Profit: $70,424.90</p>
        </div>
        <div className="report-stat-card warning">
          <span>Low Stock Alert</span>
          <h3>2</h3>
          <p className="card-sub-text">Items need reordering</p>
        </div>
        <div className="report-stat-card">
          <span>Dead Stock</span>
          <h3>0</h3>
          <p className="card-sub-text">No Sales in 30+ days</p>
        </div>
        <div className="report-stat-card">
          <span>Fast Movers</span>
          <h3>7</h3>
          <p className="card-sub-text">High turnover items</p>
        </div>
      </div>

      {/* Stock Level Distribution Bar */}
      <div className="report-content-box">
        <h4>Stock Level Distribution</h4>
        <div className="stock-level-bar">
          <div className="stock-segment critical" style={{ width: '15%' }}>Critical (1)</div>
          <div className="stock-segment low" style={{ width: '15%' }}>Low (1)</div>
          <div className="stock-segment normal" style={{ width: '25%' }}>Normal (2)</div>
          <div className="stock-segment high" style={{ width: '20%' }}>High (1)</div>
          <div className="stock-segment excess" style={{ width: '25%' }}>Excess (9)</div>
        </div>
      </div>

      {/* Category Analysis Table */}
      <div className="report-content-box">
        <h4>Category Analysis</h4>
        <div className="inventory-table-container">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Items</th>
                <th>Quantity</th>
                <th>Value</th>
                <th>% of Total</th>
              </tr>
            </thead>
            <tbody>
              {/* Sample Row */}
              <tr>
                <td>American Distilled Spirits Specialty</td>
                <td>1</td>
                <td>753</td>
                <td>$84,712.50</td>
                <td>
                  <div className="progress-bar-container">
                    <div className="progress-bar" style={{ width: '40.1%', backgroundColor: '#6a5af9' }}></div>
                    <span>40.1%</span>
                  </div>
                </td>
              </tr>
              {/* Add more rows as needed */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReportInventory;
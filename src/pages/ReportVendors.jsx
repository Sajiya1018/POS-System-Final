import React from 'react';

function ReportVendors() {
  return (
    <div className="report-content-area">
      {/* Filters (This page has no filters) */}
      <div className="report-filters" style={{ marginBottom: 0 }}></div>

      {/* Summary Cards */}
      <div className="report-summary-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
        <div className="report-stat-card centered-stat">
          <span>Total Vendors</span>
          <h3>05</h3>
        </div>
        <div className="report-stat-card centered-stat">
          <span>Total Inventory Value</span>
          <h3>$38,660.00</h3>
        </div>
        <div className="report-stat-card centered-stat">
          <span>Average Margin</span>
          <h3>33.6%</h3>
        </div>
      </div>

      {/* Top Vendors Table */}
      <div className="report-content-box">
        <h4>Top Vendors</h4>
        <div className="inventory-table-container">
          <table className="inventory-table vendors-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Vendor</th>
                <th>Products</th>
                <th>Inventory Value</th>
                <th>Margin %</th>
                <th>% of Total</th>
              </tr>
            </thead>
            <tbody>
              {/* Sample Row */}
              <tr>
                <td>#1</td>
                <td>Premium Spirits Co.</td>
                <td>45</td>
                <td>$15,420.00</td>
                <td>35%</td>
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

export default ReportVendors;
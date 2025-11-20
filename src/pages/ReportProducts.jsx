import React from 'react';

function ReportProducts() {
  return (
    <div className="report-content-area">
      {/* Filters (This page has no filters) */}
      <div className="report-filters" style={{ marginBottom: 0 }}></div>

      {/* Product Summary Cards */}
      <div className="report-summary-grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '25px' }}>
        <div className="report-stat-card centered-stat">
          <span>Total Performer</span>
          <h3>Western Son Original 1.75L W/2-50MLS</h3>
        </div>
        <div className="report-stat-card centered-stat">
          <span>Top Products</span>
          <h3>20</h3>
        </div>
      </div>

      {/* Product Rankings Table */}
      <div className="report-content-box">
        <h4>Product Rankings</h4>
        <div className="inventory-table-container">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {/* Sample Row */}
              <tr>
                <td>#1</td>
                <td>Western Son Original 1.75L W/2-50MLS</td>
                <td>903</td>
                <td>$44.01</td>
              </tr>
              {/* Add more rows as needed */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReportProducts;
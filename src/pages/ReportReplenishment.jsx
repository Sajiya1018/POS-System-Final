import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationCircle } from '@fortawesome/free-solid-svg-icons';

function ReportReplenishment() {
  return (
    <div className="report-content-area">
      {/* Filters */}
      <div className="report-filters">
        <div className="filter-group">
          <div className="filter-dropdown">
            <label>Analysis Period</label>
            <select>
              <option>Last 7 days</option>
              <option>Last 14 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="filter-dropdown">
            <label>Low Stock Alert (days)</label>
            <input type="number" className="filter-input" defaultValue="7" />
          </div>
        </div>
        <div>{/* Empty div for spacing */}</div>
      </div>

      {/* Replenishment Alert Banner */}
      <div className="alert-banner danger">
        <div className="alert-content">
          <strong>Out of Stock (59 items)</strong>
        </div>
        <button className="btn-alert-action">
          <FontAwesomeIcon icon={faExclamationCircle} /> Immediate Action Required
        </button>
      </div>

      {/* Replenishment Table */}
      <div className="report-content-box" style={{ padding: 0 }}>
        <div className="inventory-table-container">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>UPC</th>
                <th>Description</th>
                <th>Category</th>
                <th>Daily Sales</th>
                <th>Last Sold</th>
                <th>Suggestion Reorder</th>
                <th>Reorder Value</th>
              </tr>
            </thead>
            <tbody>
              {/* Sample Row */}
              <tr>
                <td>850000000000</td>
                <td>Christian Bros Holiday NOG</td>
                <td>Temporary & Specialty Packages</td>
                <td>7.1</td>
                <td>Yesterday</td>
                <td>150 units</td>
                <td>$927.50</td>
              </tr>
              {/* Add more rows as needed */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReportReplenishment;
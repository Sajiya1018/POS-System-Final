import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';

function ReportCompliance() {
  return (
    <div className="report-content-area">
      {/* Filters (This page has no filters) */}
      <div className="report-filters" style={{ marginBottom: 0 }}></div>

      {/* Compliance Summary Cards */}
      <div className="report-summary-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
        <div className="report-stat-card centered-stat">
          <span>Overall Status</span>
          <h3 className="status-compliant">Compliant</h3>
        </div>
        <div className="report-stat-card centered-stat">
          <span>Last Audit</span>
          <h3>Today, 04:00 PM</h3>
        </div>
        <div className="report-stat-card centered-stat">
          <span>Total Checks</span>
          <h3>2,797</h3>
        </div>
      </div>

      {/* Compliance Categories Table */}
      <div className="report-content-box">
        <h4>Compliance Categories</h4>
        <div className="inventory-table-container">
          <table className="inventory-table compliance-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Status</th>
                <th>Checks</th>
                <th>Failures</th>
                <th>Compliance Rate</th>
              </tr>
            </thead>
            <tbody>
              {/* Sample Row 1 */}
              <tr>
                <td>Age Verification</td>
                <td>
                  <span className="status-badge compliant">
                    <FontAwesomeIcon icon={faCheckCircle} /> Compliant
                  </span>
                </td>
                <td>245</td>
                <td>0</td>
                <td className="rate-good">100.0%</td>
              </tr>
              {/* Sample Row 2 */}
              <tr>
                <td>Inventory Tracking</td>
                <td>
                  <span className="status-badge warning">
                    <FontAwesomeIcon icon={faExclamationTriangle} /> Warning
                  </span>
                </td>
                <td>245</td>
                <td className="rate-bad">5</td>
                <td className="rate-bad">98.6%</td>
              </tr>
              {/* Add more rows as needed */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReportCompliance;
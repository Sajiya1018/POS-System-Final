import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faCalendarAlt, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

function TimeTracking() {
  // We can use state later to show/hide this
  const noEntries = false; 

  return (
    // We reuse .inventory-layout for the white background container
    <div className="inventory-layout" style={{ marginTop: '20px' }}>

      <div className="time-tracking-header">
        <h1 className="reports-main-title" style={{ marginBottom: 0 }}>Time Tracking</h1>
        <button className="btn-export-csv">Export to CSV</button>
      </div>

      <div className="time-tracking-filters">
        <div className="filter-group">
          <div className="filter-dropdown">
            <label>Employee</label>
            <select>
              <option>All Employees</option>
              <option>Kelly Smith</option>
              <option>Jordan Cox</option>
            </select>
            <button className="btn-clear-filter"><FontAwesomeIcon icon={faXmark} /></button>
          </div>
          <div className="filter-dropdown">
            <label>Start Date</label>
            <input type="date" className="filter-input" defaultValue="2025-08-23" />
            <button className="btn-calendar"><FontAwesomeIcon icon={faCalendarAlt} /></button>
          </div>
          <div className="filter-dropdown">
            <label>End Date</label>
            <input type="date" className="filter-input" defaultValue="2025-09-01" />
            <button className="btn-calendar"><FontAwesomeIcon icon={faCalendarAlt} /></button>
          </div>
        </div>
      </div>

      {/* Check if there are no entries */}
      {noEntries ? (
        <div className="no-data-message" style={{ marginTop: '25px' }}>
          No time entries found for the selected period.
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="time-tracking-summary-cards">
            <div className="time-summary-card">
              <h4>Kelly Smith</h4>
              <span className="role-badge cashier">Cashier</span>
              <p>Total Hours: <span className="hours-value">04h 15m 24s</span></p>
              <p>Shift: <span>1</span></p>
            </div>
            <div className="time-summary-card">
              <h4>Jordan Cox</h4>
              <span className="role-badge cashier">Cashier</span>
              <p>Total Hours: <span className="hours-value">04h 02m 21s</span></p>
              <p>Shift: <span>2</span></p>
            </div>
            <div className="time-summary-card">
              <h4>Alex Haley</h4>
              <span className="role-badge admin">Admin</span>
              <p>Total Hours: <span className="hours-value">04h 15m 24s</span></p>
              <p>Shift: <span>1</span></p>
            </div>
          </div>

          {/* Detailed Table */}
          <div className="report-content-box" style={{ marginTop: '25px' }}>
            <h4>Detailed Time Entries</h4>
            <div className="inventory-table-container">
              <table className="inventory-table time-entries-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Employee</th>
                    <th>Punch IN</th>
                    <th>Punch OUT</th>
                    <th>Duration</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Monday Sep 01, 2025</td>
                    <td>Kelly</td>
                    <td>10:15 AM</td>
                    <td></td>
                    <td>Active</td>
                    <td><span className="status-badge complete"><FontAwesomeIcon icon={faCheckCircle} /> Complete</span></td>
                  </tr>
                  <tr>
                    <td>Monday Sep 01, 2025</td>
                    <td>Jordan</td>
                    <td>10:30 AM</td>
                    <td></td>
                    <td>Active</td>
                    <td><span className="status-badge complete"><FontAwesomeIcon icon={faCheckCircle} /> Complete</span></td>
                  </tr>
                  <tr>
                    <td>Monday Sep 01, 2025</td>
                    <td>Alex</td>
                    <td>10:08 AM</td>
                    <td>02:14 PM</td>
                    <td>04h 06m 42s</td>
                    <td><span className="status-badge complete"><FontAwesomeIcon icon={faCheckCircle} /> Complete</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default TimeTracking;
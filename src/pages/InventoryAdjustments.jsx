import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus, faBoxOpen, faSackDollar } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

function InventoryAdjustments() {
  return (
    <div className="inventory-layout" style={{ marginTop: '20px' }}>

      <div className="inventory-header">
        <div className="inventory-header-left">
          <h1>Inventory</h1>
          <div className="inventory-tabs">
            {/* Links to switch between tabs */}
            <Link to="/inventory" className="tab-btn">On Hand</Link>
            <Link to="/inventory-adjustments" className="tab-btn active">Adjustments</Link>
          </div>
        </div>
      </div>

      {/* Adjustment Summary Cards */}
      <div className="transactions-summary-cards" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: '25px' }}>
        <div className="stat-card" style={{ background: 'linear-gradient(95deg, #f0fff3 0%, #e8f9e6 100%)' }}>
          <div className="stat-info">
            <span>Total In</span>
            <h3>+19359</h3>
            <p className="stat-sub-text">100 entries</p>
          </div>
          <div className="stat-icon">
            <FontAwesomeIcon icon={faCartPlus} style={{ color: '#28a745' }} />
          </div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(95deg, #fef6e7 0%, #fdecdb 100%)' }}>
          <div className="stat-info">
            <span>Total Out</span>
            <h3>-70</h3>
            <p className="stat-sub-text">2 entries</p>
          </div>
          <div className="stat-icon">
            <FontAwesomeIcon icon={faBoxOpen} style={{ color: '#ff9f43' }} />
          </div>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(95deg, #f0f4ff 0%, #e6e8ff 100%)' }}>
          <div className="stat-info">
            <span>Net Change</span>
            <h3>19359</h3>
            <p className="stat-sub-text">100 entries</p>
          </div>
          <div className="stat-icon">
            <FontAwesomeIcon icon={faSackDollar} style={{ color: '#6a5af9' }} />
          </div>
        </div>
      </div>

      {/* Adjustment Filters */}
      <div className="adjustment-filters">
        <select>
          <option>All Types</option>
          <option>Purchase</option>
          <option>Sale</option>
        </select>
        <input type="text" placeholder="Filter by UPC" />
        <button className="btn-modal-save">Search</button>
      </div>

      {/* Adjustment Table */}
      <div className="report-content-box" style={{ marginTop: '25px', padding: 0 }}>
        <div className="inventory-table-container">
          <table className="inventory-table adjustments-table">
            <thead>
              <tr>
                <th>Date time</th>
                <th>User</th>
                <th>Type</th>
                <th>UPC</th>
                <th>Description</th>
                <th>Change</th>
                <th>Before &gt; After</th>
                <th>Price</th>
                <th>Cost</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>9/1/2025 4:50:49 PM</td>
                <td>admin</td>
                <td><span className="adj-badge purchase">Purchase</span></td>
                <td>850000000000</td>
                <td>The Bitter Truth Cocktail Bar Pack</td>
                <td><span className="change-val positive">+129</span></td>
                <td>0 &gt; 129</td>
                <td>$15.61</td>
                <td>$23.62</td>
                <td>Manual inventory addition</td>
              </tr>
              <tr>
                <td>9/3/2025 10:15:30 AM</td>
                <td>admin</td>
                <td><span className="adj-badge sale">Sale</span></td>
                <td>850000000002</td>
                <td>Classic Margarita Mix</td>
                <td><span className="change-val negative">-60</span></td>
                <td><span className="before-after">160 &gt; 100</span></td>
                <td>$12.50</td>
                <td>$18.75</td>
                <td>Sale Transaction #186001</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default InventoryAdjustments;
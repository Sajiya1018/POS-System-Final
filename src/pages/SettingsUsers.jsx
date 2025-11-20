import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faTimesCircle } from '@fortawesome/free-solid-svg-icons';

// --- Add New User Form Component ---
function AddUserForm({ onCancel }) {
  return (
    <div className="add-user-form-container">
      <h4>Add New User</h4>
      <form className="add-user-form">
        <div className="form-group">
          <label htmlFor="username">Username *</label>
          <input type="text" id="username" placeholder="steve_cashier" />
        </div>
        <div className="form-group">
          <label htmlFor="full-name">Full Name *</label>
          <input type="text" id="full-name" placeholder="Steven" />
        </div>
        <div className="form-group">
          <label htmlFor="role">Role *</label>
          <select id="role">
            <option value="cashier">Cashier</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="pin">Pin *</label>
          <input type="password" id="pin" placeholder="Enter 4-digit PIN" maxLength="4" />
        </div>
        <div className="form-group">
          <label htmlFor="pin-confirm">Confirm Pin *</label>
          <input type="password" id="pin-confirm" placeholder="Confirm 4-digit PIN" maxLength="4" />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-confirm-user">Confirm User</button>
          <button type="button" className="btn-cancel-user" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}


// --- Users Table Row Component ---
function UserTableRow({ user }) {
  // Status එකට ගැලපෙන class එක දානවා
  const statusClass = user.status === 'Active' ? 'status-active' : 'status-inactive';
  const roleClass = user.role.toLowerCase().replace(' ', '-');

  return (
    <tr>
      <td>{user.username}</td>
      <td>{user.fullName}</td>
      <td><span className={`role-pill ${roleClass}`}>{user.role}</span></td>
      <td>
        <span className={`status-pill ${statusClass}`}>
          <FontAwesomeIcon icon={user.status === 'Active' ? faCheckCircle : faTimesCircle} />
          {user.status}
        </span>
      </td>
      <td>{user.lastLogin}</td>
      <td>{user.created}</td>
      <td>
        <button className="btn-remove-user">Remove</button>
      </td>
    </tr>
  );
}


// --- Main SettingsUsers Page Component ---
function SettingsUsers() {
  // 1. Add User form එක open ද/close ද කියලා මතක තියාගන්න State
  const [isAddingUser, setIsAddingUser] = useState(false);

  // 2. Sample data for the table
  const users = [
    { username: 'admin', fullName: 'Store Administrator', role: 'Admin', status: 'Active', lastLogin: '23/08/2025 10:15 AM', created: '03/04/2025' },
    { username: 'kelly', fullName: 'Kelly Smith', role: 'Cashier', status: 'Active', lastLogin: '23/08/2025 10:15 AM', created: '03/04/2025' },
    { username: 'mike', fullName: 'Emily Stone', role: 'Manager', status: 'Active', lastLogin: '25/08/2025 09:00 AM', created: '02/01/2025' },
    { username: 'sara', fullName: 'Liam Wright', role: 'Sales Associate', status: 'Inactive', lastLogin: '24/08/2025 11:30 AM', created: '15/06/2025' },
  ];

  return (
    <>
      {/* "Add New User" button එක click කලාම isAddingUser true කරනවා */}
      {!isAddingUser && (
        <button 
          className="btn-add-new-user-main" 
          onClick={() => setIsAddingUser(true)}
        >
          Add New User
        </button>
      )}

      {/* isAddingUser true නම්, form එක පෙන්නනවා */}
      {isAddingUser && (
        <AddUserForm onCancel={() => setIsAddingUser(false)} />
      )}

      {/* Users Table */}
      <div className="users-table-container">
        <table className="new-users-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Full Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <UserTableRow key={user.username} user={user} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default SettingsUsers;
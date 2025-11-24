import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faTimesCircle, faSpinner } from '@fortawesome/free-solid-svg-icons';

// --- Global API URL ---
const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:5000'; 


// --- Add New User Form Component ---
// onCreateSuccess - User ව Database එකේ save කරාම, parent component එකට කියන්න
function AddUserForm({ onCancel, onCreateSuccess }) {
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    role: 'cashier',
    pin: '',
    pinConfirm: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // --- Validation ---
    if (!formData.username || !formData.fullName || !formData.pin || !formData.pinConfirm) {
      setError('All fields marked with * are required.');
      setIsSubmitting(false);
      return;
    }
    if (formData.pin !== formData.pinConfirm) {
      setError('PINs do not match.');
      setIsSubmitting(false);
      return;
    }
    if (formData.pin.length !== 4) {
      setError('PIN must be 4 digits.');
      setIsSubmitting(false);
      return;
    }

    // Prepare data for API (Remove pinConfirm, force lowercase username)
    const dataToSend = {
      username: formData.username.toLowerCase(),
      fullName: formData.fullName,
      role: formData.role,
      pin: formData.pin,
      password: formData.role === 'admin' ? 'default_admin_pass' : undefined // Admin require password in schema
    };

    try {
      const response = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`User ${data.username} created successfully!`);
        onCreateSuccess(data); // Parent component එකට success message යවනවා
      } else {
        setError(data.message || 'Failed to create user. Username might be taken.');
      }
    } catch (err) {
      setError('Network error. Could not connect to server.');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="add-user-form-container">
      <h4>Add New User</h4>
      <form className="add-user-form" onSubmit={handleSubmit}>
        
        {/* Error Display */}
        {error && (
            <div style={{ gridColumn: 'span 5', color: 'red', textAlign: 'center', fontSize: '0.9rem', marginBottom: '5px' }}>
                <FontAwesomeIcon icon={faTimesCircle} /> {error}
            </div>
        )}

        <div className="form-group">
          <label htmlFor="username">Username *</label>
          <input type="text" id="username" placeholder="steve_cashier" value={formData.username} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input type="text" id="fullName" placeholder="Steven" value={formData.fullName} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="role">Role *</label>
          <select id="role" value={formData.role} onChange={handleChange}>
            <option value="cashier">Cashier</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="pin">Pin *</label>
          <input type="password" id="pin" placeholder="Enter 4-digit PIN" maxLength="4" value={formData.pin} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="pinConfirm">Confirm Pin *</label>
          <input type="password" id="pinConfirm" placeholder="Confirm 4-digit PIN" maxLength="4" value={formData.pinConfirm} onChange={handleChange} />
        </div>
        <div className="form-actions" style={{ gridColumn: '4 / 6' }}>
          <button type="submit" className="btn-confirm-user" disabled={isSubmitting}>
            {isSubmitting ? <FontAwesomeIcon icon={faSpinner} spin /> : 'Confirm User'}
          </button>
          <button type="button" className="btn-cancel-user" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}


// --- Users Table Row Component (No Change) ---
function UserTableRow({ user, onDelete }) {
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
      <td>{user.lastLogin || '-'}</td>
      <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}</td> 
      <td>
        <button className="btn-remove-user" onClick={() => onDelete(user._id, user.username)}>Remove</button>
      </td>
    </tr>
  );
}


// --- Main SettingsUsers Page Component ---
function SettingsUsers() {
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [users, setUsers] = useState([]); 
  const [isLoading, setIsLoading] = useState(true);

  // Global API URL
  const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:5000'; 

  // 1. Fetch Users from Backend (GET /api/users)
  const fetchUsers = async () => {
    // ... (Error handling code removed for brevity, trust the main error)
    try {
      const response = await fetch(`${API_URL}/api/users`);
      if (!response.ok) {
          throw new Error('Server error');
      }
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []); 

  // 2. Delete User Logic (DELETE /api/users/:id) (No Change)
  const handleDeleteUser = async (userId, username) => {
    if (!window.confirm(`Are you sure you want to remove user "${username}"?`)) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/users/${userId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setUsers(users.filter(user => user._id !== userId));
        alert(`User ${username} deleted successfully.`);
      } else {
        alert(`Failed to delete user ${username}.`);
      }
    } catch (error) {
      console.error("Delete Error:", error);
      alert("Error connecting to server for delete.");
    }
  };

  // 3. Create User Logic (Callback from AddUserForm)
  const handleUserCreateSuccess = (newUser) => {
      // 1. New user ව list එකට add කරනවා (Immediate update)
      setUsers(prevUsers => [...prevUsers, newUser]);
      // 2. Form එක වහනවා
      setIsAddingUser(false);
  };


  return (
    <>
      {!isAddingUser && (
        <button 
          className="btn-add-new-user-main" 
          onClick={() => setIsAddingUser(true)}
        >
          Add New User
        </button>
      )}

      {isAddingUser && (
        <AddUserForm 
            onCancel={() => setIsAddingUser(false)} 
            onCreateSuccess={handleUserCreateSuccess} // <-- Success callback
        />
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
            {isLoading ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}><FontAwesomeIcon icon={faSpinner} spin /> Loading Users...</td></tr>
            ) : (
                users.map(user => (
                    <UserTableRow 
                        key={user._id} 
                        user={user} 
                        onDelete={handleDeleteUser} 
                    />
                ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default SettingsUsers;
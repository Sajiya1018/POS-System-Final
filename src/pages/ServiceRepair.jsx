import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faSpinner, faEye } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

import EditTicketModal from '../components/EditTicketModal'; // <-- Edit Modal

// Global API URL
const API_URL = 'http://localhost:5000'; 

// --- Status Color Utility ---
const getStatusColor = (status) => {
    switch (status) {
        case 'Completed': return '#28a745'; // Green
        case 'In Progress': return '#007bff'; // Blue
        case 'Canceled': return '#e74c3c'; // Red
        case 'Pending': 
        default: return '#ff9f43'; // Yellow/Orange
    }
};

// --- History Table Row Component ---
function TicketTableRow({ ticket, onViewClick }) {
    const statusColor = getStatusColor(ticket.status);
    const statusClass = ticket.status.toLowerCase().replace(' ', '-');
    
    return (
        <tr style={{ borderBottom: '1px solid #f0f2f7' }}>
            <td style={{ padding: '10px 15px', fontSize: '0.9rem', color: '#555' }}>
                {ticket._id.slice(-6).toUpperCase()}
            </td>
            <td style={{ padding: '10px 15px', fontSize: '0.9rem', color: '#333' }}>
                {ticket.customer?.fullName || 'N/A'}
                <p style={{ fontSize: '0.8rem', color: '#6a5af9' }}>{ticket.customer?.phoneNumber || 'N/A'}</p>
            </td>
            <td style={{ padding: '10px 15px', fontSize: '0.9rem' }}>{ticket.deviceModel}</td>
            <td style={{ padding: '10px 15px', fontSize: '0.9rem', color: '#333' }}>
                <span className={`status-pill ${statusClass}`} style={{ backgroundColor: statusClass === 'completed' ? '#eaf7ec' : '#fff8e6', color: statusColor }}>
                    {ticket.status}
                </span>
            </td>
            <td style={{ padding: '10px 15px', fontSize: '0.9rem' }}>
                ${(ticket.serviceCost || 0).toFixed(2)}
            </td>
            <td style={{ padding: '10px 15px' }}>
                <button 
                    className="btn-modify" 
                    style={{ backgroundColor: '#6a5af9', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
                    onClick={() => onViewClick(ticket)} // <-- Click to open modal
                >
                    <FontAwesomeIcon icon={faEye} /> View/Edit
                </button>
            </td>
        </tr>
    );
}

// --- Main ServiceRepair Page Component ---
function ServiceRepair() {
  const [formData, setFormData] = useState({
    customerName: 'Sajith chanus', deviceModel: '', imei: '', faultDescription: '', serviceCost: 0,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  
  // States for History Table and Modal
  const [tickets, setTickets] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState(null); // Ticket to view/edit

  const fetchTickets = async () => {
      try {
          const response = await fetch(`${API_URL}/api/tickets`);
          const data = await response.json();
          setTickets(data);
      } catch (error) {
          console.error("Error fetching tickets:", error);
      } finally {
          setHistoryLoading(false);
      }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    if (!formData.deviceModel || !formData.imei || !formData.faultDescription) {
        setMessage("Error: All fields marked * are required.");
        setIsSubmitting(false);
        return;
    }

    try {
        const customerId = "65a1e0b5a3f1240015b67890"; // Dummy Customer ID
        const dataToSend = {
            ...formData,
            customer: customerId, 
            serviceCost: parseFloat(formData.serviceCost),
        };
        
        const response = await fetch(`${API_URL}/api/tickets`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dataToSend),
        });

        if (response.ok) {
            // Success: Update state and show success message
            setMessage(`✅ Service Ticket created successfully! ID: ${result._id.slice(-6).toUpperCase()}`);
            fetchTickets(); // Refresh list immediately
            setFormData({ customerName: 'Sajith chanus', deviceModel: '', imei: '', faultDescription: '', serviceCost: 0 }); 
        } else {
            const errorData = await response.json();
            setMessage(`❌ Failed: ${errorData.message || response.statusText}`);
        }

    } catch {
        setMessage("❌ Network error. Could not connect to API.");
    } finally {
        setIsSubmitting(false);
    }
  };
  
  // Logic to update the list immediately after modal save
  const handleUpdateTicket = (updatedTicket) => {
      setTickets(prevTickets => prevTickets.map(ticket => 
          // Check ID and replace with updated data
          ticket._id === updatedTicket._id ? updatedTicket : ticket
      ));
      setSelectedTicket(null); // Close modal
  };


  return (
    <>
      <div className="inventory-layout" style={{ marginTop: '20px' }}>
        <h1>Service & Repair Management</h1>
        <p style={{ color: '#777', marginBottom: '20px' }}>Create and track repair jobs for customer devices.</p>

        <div className="settings-card">
          <h4>Create New Service Ticket</h4>
          
          <form onSubmit={handleSubmit} className="add-user-form" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px', padding: '0 0 20px' }}>
              
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label htmlFor="customerName" style={{ fontSize: '1rem', fontWeight: 600 }}>Customer Information</label>
                  <input type="text" id="customerName" placeholder="Search Customer..." value={formData.customerName} onChange={handleChange} />
              </div>

              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label htmlFor="deviceModel" style={{ fontSize: '1rem', fontWeight: 600 }}>Device Details</label>
                  <input type="text" id="deviceModel" placeholder="Device Model *" value={formData.deviceModel} onChange={handleChange} />
              </div>
              
              <div className="form-group">
                  <label htmlFor="imei">IMEI / Serial Number *</label>
                  <input type="text" id="imei" placeholder="15 digits" value={formData.imei} onChange={handleChange} />
              </div>
              <div className="form-group">
                  <label htmlFor="serviceCost">Estimated Cost ($)</label>
                  <input type="number" id="serviceCost" placeholder="0" value={formData.serviceCost} onChange={handleChange} />
              </div>
              
              <div className="form-group" style={{ gridColumn: 'span 4' }}>
                  <label htmlFor="faultDescription">Fault Description *</label>
                  <textarea id="faultDescription" rows="4" placeholder="Describe the fault..." value={formData.faultDescription} onChange={handleChange}></textarea>
              </div>

              {message && (
                  <div style={{ gridColumn: 'span 4', textAlign: 'center', color: message.startsWith('✅') ? 'green' : 'red', fontWeight: 600 }}>
                      {message}
                  </div>
              )}

              <div style={{ gridColumn: 'span 4', textAlign: 'right' }}>
                  <button type="submit" className="btn-confirm-user" style={{ padding: '10px 30px', backgroundColor: '#28a745', marginLeft: '10px' }} disabled={isSubmitting}>
                      {isSubmitting ? <FontAwesomeIcon icon={faSpinner} spin /> : <><FontAwesomeIcon icon={faPlusCircle} /> Create Ticket</>}
                  </button>
              </div>
          </form>
        </div>

        <div className="settings-card">
          <h4>Recent Service Tickets ({tickets.length})</h4>
          <div className="inventory-table-container">
              {historyLoading ? (
                  <p style={{ textAlign: 'center', color: '#777', padding: '20px' }}>Loading Tickets...</p>
              ) : tickets.length > 0 ? (
                  <table className="inventory-table">
                      <thead>
                          <tr>
                              <th>Ticket ID</th>
                              <th>Customer</th>
                              <th>Device</th>
                              <th>Cost</th>
                              <th>Status</th>
                              <th>Actions</th>
                          </tr>
                      </thead>
                      <tbody>
                          {tickets.map(ticket => (
                              <TicketTableRow key={ticket._id} ticket={ticket} onViewClick={() => setSelectedTicket(ticket)} />
                          ))}
                      </tbody>
                  </table>
              ) : (
                  <p style={{ textAlign: 'center', color: '#777', padding: '20px' }}>No service tickets found.</p>
              )}
          </div>
        </div>
      </div>
      
      {/* --- View/Edit/Print Modal --- */}
      {selectedTicket && (
          <EditTicketModal 
              isOpen={!!selectedTicket}
              onClose={() => setSelectedTicket(null)}
              ticket={selectedTicket}
              onUpdateSuccess={handleUpdateTicket}
          />
      )}
    </>
  );
}

export default ServiceRepair;
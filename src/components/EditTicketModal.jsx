import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faSave, faSpinner, faTimesCircle } from '@fortawesome/free-solid-svg-icons';

// API URL
const API_URL = 'http://localhost:5000'; 

const DEFAULT_EDIT_TICKET_FORM = {
  customer: { fullName: '', phoneNumber: '' },
  deviceModel: '',
  imei: '',
  serviceCost: 0,
  status: 'Pending',
  notes: '',
  _id: null,
};

function EditTicketModal({ isOpen, onClose, ticket, onUpdateSuccess }) {
  const [formData, setFormData] = useState(() => ticket ? { ...DEFAULT_EDIT_TICKET_FORM, ...ticket, customer: ticket.customer ?? DEFAULT_EDIT_TICKET_FORM.customer } : DEFAULT_EDIT_TICKET_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (ticket) {
      setFormData({ ...DEFAULT_EDIT_TICKET_FORM, ...ticket, customer: ticket.customer ?? DEFAULT_EDIT_TICKET_FORM.customer });
    } else {
      setFormData(DEFAULT_EDIT_TICKET_FORM);
    }
  }, [ticket]);

  if (!ticket) return null;

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/api/tickets/${ticket._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const updatedTicket = await response.json();
        onUpdateSuccess(updatedTicket); // Update the list in the parent component
        setMessage('✅ Ticket Updated!');
      } else {
        setMessage('❌ Failed to update ticket.');
      }
    } catch (error) {
      console.error('EditTicketModal: update error', error);
      setMessage('❌ Network Error.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print(); // Browser Print Dialog
  };

  const statusClass = (formData.status || 'Pending').toLowerCase().replace(' ', '-');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Ticket ID: ${ticket?._id ? ticket._id.slice(-6).toUpperCase() : ''}`}>
      <form onSubmit={handleSave} className="modal-form" style={{ paddingBottom: '0' }}>
        
        {/* Status and Cost */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', padding: '10px 20px', border: '1px solid #eee', borderRadius: '8px', backgroundColor: '#f8f9fa' }}>
            <p style={{ margin: 0 }}>Customer: <strong>{formData.customer?.fullName || ticket?.customer?.fullName || 'N/A'}</strong></p>
            <p style={{ margin: 0 }}>
                Status: <span className={`status-pill ${statusClass}`} style={{ marginLeft: '5px' }}>{formData.status}</span>
            </p>
        </div>

        {/* Device & Fault Details */}
        <div className="customer-form-grid" style={{ marginBottom: '20px' }}>
          <div className="form-group grid-span-2">
            <label htmlFor="deviceModel">Device Model / IMEI</label>
            <p style={{ fontWeight: 600 }}>{formData.deviceModel} ({formData.imei})</p>
          </div>
          
          <div className="form-group">
            <label htmlFor="serviceCost">Service Cost ($)</label>
            <input type="number" id="serviceCost" value={formData.serviceCost} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label htmlFor="status">Update Status</label>
            <select id="status" value={formData.status} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Canceled">Canceled</option>
            </select>
          </div>
          
          <div className="form-group grid-span-2">
            <label htmlFor="notes">Technician Notes</label>
            <textarea id="notes" rows="3" value={formData.notes} onChange={handleChange} placeholder="Add notes for service..."></textarea>
          </div>
        </div>

        {message && <p style={{ color: message.startsWith('✅') ? 'green' : 'red', textAlign: 'center' }}>{message}</p>}

        <div className="modal-footer" style={{ borderTop: 'none', justifyContent: 'space-between', paddingTop: '15px' }}>
          <button type="button" className="btn-modal-cancel" onClick={onClose} disabled={isSubmitting}>
            <FontAwesomeIcon icon={faTimesCircle} /> Close
          </button>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" className="btn-confirm-user" style={{ backgroundColor: '#007bff' }} onClick={handlePrint}>
              <FontAwesomeIcon icon={faPrint} /> Print
            </button>
            <button type="submit" className="btn-modal-save" disabled={isSubmitting}>
              {isSubmitting ? <FontAwesomeIcon icon={faSpinner} spin /> : <><FontAwesomeIcon icon={faSave} /> Save Changes</>}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}

export default EditTicketModal;
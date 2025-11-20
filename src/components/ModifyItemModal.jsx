import React, { useState } from 'react';

// Modifying an item is a separate component
function ModifyItemModal({ item, onClose, onSave }) {
  // 1. Inputs වල states හදනවා
  const [formData, setFormData] = useState({
    cost: item.cost,
    price: item.price,
    qty: item.qty
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: parseFloat(e.target.value) // Numbers විදිහට save කරනවා
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ඊළඟට අපි මේ data Backend එකට යවන්න ඕනෙ. දැනට console log කරමු
    console.log("Saving changes for item:", item.description, formData);
    onSave(item._id, formData); // Parent component එකට data යවනවා
    onClose();
  };

  return (
    // Reusing modal-overlay and styling for the box
    <div className="modal-overlay" style={{ display: 'flex' }}>
      <div className="modal-content" style={{ maxWidth: '500px' }}>
        <div className="modal-header" style={{ backgroundColor: '#f8f9fa' }}>
          <h2>Modify Inventory Item</h2>
          <button className="btn-close-modal" onClick={onClose}>
            &times;
          </button>
        </div>
        
        <form className="modal-form" onSubmit={handleSubmit}>
          
          <div className="form-group" style={{ padding: '0 0 15px' }}>
            <p className="item-name-display">{item.description}</p>
            <p className="item-upc-display">UPC: {item.upc}</p>
          </div>

          <div className="form-group">
            <label htmlFor="cost">Cost ($)</label>
            <input type="number" id="cost" step="0.01" value={formData.cost} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price ($)</label>
            <input type="number" id="price" step="0.01" value={formData.price} onChange={handleChange} />
          </div>
          
          <div className="form-group">
            <label htmlFor="qty">Quantity</label>
            <input type="number" id="qty" value={formData.qty} onChange={handleChange} />
          </div>

          <div className="modal-footer" style={{ borderTop: 'none' }}>
            <button type="button" className="btn-modal-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-modal-save">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModifyItemModal;
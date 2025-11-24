import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faBarcode } from '@fortawesome/free-solid-svg-icons';

// This component is the fully styled receipt for printing
function ReceiptView({ transactionData, storeConfig, onClose }) {
  const { items, totalAmount, subtotal, tax, paymentMethod } = transactionData;
  const storeName = storeConfig?.storeName || "DEERINGS MARKET";

  // Use a unique ID to target the print area
  const receiptRef = React.useRef(null);

  const handlePrint = () => {
    // Standard browser print function
    // We target a specific area, or just print the whole component
    window.print();
  };

  return (
    <div className="modal-overlay" style={{ display: 'flex' }}>
      <div className="modal-content receipt-modal" style={{ maxWidth: '420px', minHeight: '80vh' }}>
        
        {/* Header with Print button */}
        <div className="modal-header" style={{ borderBottom: '1px solid #eee' }}>
            <h2>Receipt</h2>
            <div className="receipt-modal-actions">
                <button className="btn-action-icon" onClick={handlePrint} style={{ color: '#007bff' }}>
                    <FontAwesomeIcon icon={faPrint} /> Print
                </button>
            </div>
        </div>

        {/* PRINTABLE AREA */}
        <div className="receipt-body-wrapper" ref={receiptRef} style={{ padding: '20px', backgroundColor: '#fff', margin: '20px', border: '1px dashed #ccc' }}>
            
            <div className="receipt-header">
                <h3>{storeName}</h3>
                <p>{storeConfig.addressLine1 || '123 Main Street'}</p>
                <p>{storeConfig.phoneNumber || '(555) 123-4567'}</p>
            </div>

            <div className="receipt-info">
                <p><strong>Transaction:</strong> #18646 (Dummy)</p>
                <p><strong>Date:</strong> {new Date().toLocaleString()}</p>
                <p><strong>Cashier:</strong> {transactionData.user || 'Admin'}</p>
            </div>

            <table className="receipt-table">
                <thead>
                    <tr><th>Item</th><th>Qty</th><th>Total</th></tr>
                </thead>
                <tbody>
                    {items.map((item, index) => (
                        <tr key={index}>
                            <td>{item.description}</td>
                            <td>{item.qty}</td>
                            <td>${item.total.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="receipt-summary">
                <div className="summary-line"><span>Subtotal:</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="summary-line"><span>Tax:</span><span>${tax.toFixed(2)}</span></div>
                <div className="summary-line total"><span>TOTAL:</span><span>${totalAmount.toFixed(2)}</span></div>
                <div className="summary-line" style={{ marginTop: '10px' }}><span>Payment Method:</span><span>{paymentMethod}</span></div>
            </div>

            <div className="receipt-barcode" style={{ textAlign: 'center', marginTop: '20px' }}>
                <FontAwesomeIcon icon={faBarcode} style={{ fontSize: '3rem', color: '#333' }} />
                <p>850000018646</p>
            </div>

            <div className="receipt-footer" style={{ textAlign: 'center', marginTop: '10px' }}>
                <p>{storeConfig.receiptFooter || 'Thank you for your business!'}</p>
            </div>

        </div>

        <div className="modal-footer" style={{ borderTop: 'none', justifyContent: 'center' }}>
            <button className="btn-modal-cancel" onClick={onClose} style={{ flex: 'none', padding: '10px 30px' }}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default ReceiptView;
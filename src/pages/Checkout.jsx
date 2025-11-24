import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartArrowDown, faTrash } from '@fortawesome/free-solid-svg-icons';

import Modal from '../components/Modal';
import NumpadModal from '../components/NumpadModal';
import ActiveTillModal from '../components/ActiveTillModal';
import ReceiptView from '../components/ReceiptView';
import { useConfig } from '../context/ConfigContext'; 

// --- NEW COMPONENT IMPORTS ---
import CheckoutSidebar from '../components/CheckoutSidebar'; 
import AddCustomerModal from '../components/AddCustomerModal'; 
import SearchCustomerModal from '../components/SearchCustomerModal'; 

// Global API URL (Fixed for local development)
const API_URL = 'http://localhost:5000'; 


// --- Cart Item Row Component (Helper) ---
function CartItemRow({ item, index, onDiscountClick, onQtyChange, onRemoveItem }) {
  const itemTax = (item.taxAmount || 0) * (item.qty || 0); // Robust tax calculation

  return (
    <tr>
      <td>{index + 1}</td>
      <td>{item.category === 'Food' ? 'No' : 'Yes'}</td>
      <td>{item.description}</td>
      <td>
        <div className="qty-control">
          <button className="qty-btn" onClick={() => onQtyChange(item._id, item.qty - 1)}>-</button>
          <input type="text" value={item.qty} readOnly />
          <button className="qty-btn" onClick={() => onQtyChange(item._id, item.qty + 1)}>+</button>
        </div>
      </td>
      <td>${(item.price || 0).toFixed(2)}</td>
      <td>${itemTax.toFixed(2)}</td>
      <td>
        <button className="btn-discount" onClick={() => onDiscountClick(item)}>Discount</button>
        <button className="btn-cart-delete" onClick={() => onRemoveItem(item._id)}><FontAwesomeIcon icon={faTrash} /></button>
      </td>
    </tr>
  );
}


// --- Main Checkout Page ---
function Checkout() {
  
  // --- States and Context ---
  const { config } = useConfig(); 
  const [cartItems, setCartItems] = useState([]);
  const [currentModal, setCurrentModal] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchInputRef = useRef(null);

  // --- CUSTOMER STATES ---
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false); 
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false); 


  // --- Fetch Products from Backend ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        const contentType = response.headers.get('content-type') || '';

        if (!contentType.includes('application/json')) {
          console.error('Backend did not return JSON for products, status:', response.status);
          setProducts([]);
        } else if (!response.ok) {
          console.error('Failed to fetch products, status:', response.status);
          setProducts([]);
        } else {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // --- Handle Checkout (Save to Database and Print) ---
  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }
    // Final Validation: Customer is required for this shop
    if (!selectedCustomer) {
        alert("Please add or select a customer before checkout.");
        return;
    }

    const grandTotal = subtotal + tax;

    const transactionData = {
      items: cartItems.map(item => ({ 
        description: item.description, 
        qty: item.qty, 
        price: item.price, 
        total: item.price * item.qty,
        _id: item._id
      })),
      subtotal: subtotal, 
      tax: tax, 
      totalAmount: grandTotal, 
      paymentMethod: 'Cash',
      customerId: selectedCustomer._id, // Sending customer ID to backend
    };

    try {
      const response = await fetch(`${API_URL}/api/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transactionData),
      });

      const contentType = response.headers.get('content-type') || '';
      let savedTransaction = null;

      if (!contentType.includes('application/json')) {
        console.error('Backend did not return JSON for transaction, status:', response.status);
        alert("❌ Server error: invalid response. Check if backend is running.");
        return;
      }

      if (response.ok) {
        try {
          savedTransaction = await response.json();
          // Success: Open Receipt Modal using server-saved transaction
          setCurrentModal('receiptView');
          setSelectedItem({ ...savedTransaction, user: selectedCustomer.fullName });
          setCartItems([]);
        } catch (error) {
          console.error("Error parsing transaction response:", error);
          alert("❌ Failed to parse server response.");
        }
      } else {
        alert("❌ Failed to save transaction.");
      }
    } catch (error) {
      console.error("Error during checkout:", error);
      alert("❌ Network error. Could not reach server.");
    }
  };

  // --- Customer Handlers ---
  const handleCustomerAction = (action) => {
    if (action === 'add') {
      setIsCustomerModalOpen(true);
    } else if (action === 'search') { 
      setIsSearchModalOpen(true); 
    } else if (action === 'clear') {
      setSelectedCustomer(null);
    } else if (action === 'service') {
      // Direct link to the service page
      window.location.href = '/service-repair'; 
    } else if (action === 'imei') {
      setCurrentModal('imeiLookup'); 
    }
  };

  const handleCustomerAdded = (newCustomer) => {
    setSelectedCustomer(newCustomer);
    setIsCustomerModalOpen(false); 
    setIsSearchModalOpen(false);   
  };

  const handleCustomerSelectedFromSearch = (customer) => {
    setSelectedCustomer(customer);
    setIsSearchModalOpen(false);
  };
  
  // --- Utility Functions ---
  const handleScannerClick = () => { if (searchInputRef.current) searchInputRef.current.focus(); };
  const handleTillClick = () => { setCurrentModal('activeTill'); };
  const openDiscountModal = (item) => { setSelectedItem(item); setCurrentModal('discount'); };
  const closeModal = () => { setCurrentModal(null); setSelectedItem(null); };
  const addTestItem = () => {
    if (products.length > 0) { const sampleProduct = products[0]; addToCart(sampleProduct); }
  };
  const handleClearCart = () => setCartItems([]);
  const handleRemoveItem = (id) => setCartItems(prev => prev.filter(item => item._id !== id));
  const handleQtyChange = (id, newQty) => {
    if (newQty <= 0) { handleRemoveItem(id); return; }
    setCartItems(prev => prev.map(item => item._id === id ? { ...item, qty: newQty } : item));
  };
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item._id === product._id);
      if (existingItem) { return prevItems.map(item => item._id === product._id ? { ...item, qty: item.qty + 1 } : item); }
      const isTaxable = product.category !== 'Food';
      const taxAmt = isTaxable ? product.price * 0.06 : 0;
      return [...prevItems, { ...product, qty: 1, taxAmount: taxAmt, taxable: isTaxable, price: product.price, _id: product._id }];
    });
    setSearchTerm('');
    setShowSuggestions(false);
    if (searchInputRef.current) searchInputRef.current.focus();
  };

  // Search Logic
  const filteredProducts = products.filter(product => 
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) || String(product.upc || '').includes(searchTerm)
  );

  // Totals (Robust Calculation)
  const isCartEmpty = cartItems.length === 0;
  const totalItems = cartItems.reduce((sum, item) => sum + (item.qty || 0), 0);
  const subtotal = cartItems.reduce((sum, item) => sum + ((item.price || 0) * (item.qty || 0)), 0);
  const tax = cartItems.reduce((sum, item) => sum + ((item.taxAmount || 0) * (item.qty || 0)), 0);

  return (
    <>
      <div className="checkout-layout">
        <main className="pos-main">
          <div className="pos-main-header">
            <h1>Point of Sale</h1>
            <div className="pos-main-actions">
              <button className="btn-pos-header" onClick={handleScannerClick}>Scanner</button>
              <button className="btn-pos-header" onClick={addTestItem} disabled={isLoading}>
                {isLoading ? "Loading..." : "Populate (DB)"}
              </button>
              <button className="btn-pos-header" onClick={handleTillClick}>Till</button>
            </div>
          </div>

          <h2>Cart ({totalItems} Items)</h2>

          {/* Search Bar & Dropdown */}
          <div className="item-entry-bar" ref={searchInputRef}>
            <input 
              type="text" 
              placeholder="Scan or enter UPC / Search by name" 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              disabled={isLoading}
            />
            
            {/* Dropdown Logic */}
            {showSuggestions && searchTerm && filteredProducts.length > 0 && (
              <div className="search-results-dropdown" style={{ display: 'block' }}>
                {filteredProducts.map(product => (
                  <div 
                    key={product._id} 
                    className="search-item"
                    onClick={() => addToCart(product)}
                  >
                    <div className="item-info"><strong>{product.description}</strong><span className="item-details">{product.category} | UPC: {product.upc}</span></div>
                    <div className="item-price"><strong>${(product.price || 0).toFixed(2)}</strong><span>Stock: {product.qty || 0}</span></div>
                  </div>
                ))}
              </div>
            )}
            <button className="btn btn-add-item">Add Item</button>
            <button className="btn btn-clear-cart" onClick={handleClearCart}>Clear Cart</button>
          </div>

          {/* Cart Table */}
          <div className="cart-table-container">
            <table className="cart-table">
              <thead><tr><th>#</th><th>Taxable</th><th>Description</th><th>Qty.</th><th>Unit Price</th><th>Tax Amount</th><th>Actions</th></tr></thead>
              <tbody>
                {!isCartEmpty && cartItems.map((item, index) => (
                  <CartItemRow key={item._id} item={item} index={index} onDiscountClick={openDiscountModal} onQtyChange={handleQtyChange} onRemoveItem={handleRemoveItem} />
                ))}
              </tbody>
            </table>
            {isCartEmpty && (
              <div className="cart-empty">
                <FontAwesomeIcon icon={faCartArrowDown} className="empty-icon" />
                <h3>{isLoading ? "Connecting..." : "Cart is empty"}</h3>
                <p>Scan items, use the search bar above, or tap the quick action buttons to add items to your cart.</p>
              </div>
            )}
          </div>
        </main>
        
        {/* === Sidebar (Right) === */}
        <CheckoutSidebar 
          totalItems={totalItems}
          subtotal={subtotal}
          tax={tax}
          onCheckout={handleCheckout}
          onAddCustomerClick={() => setIsCustomerModalOpen(true)}
          onSearchCustomerClick={() => setIsSearchModalOpen(true)}
          onServiceRepairClick={() => handleCustomerAction('service')}
          onClearCustomer={() => setSelectedCustomer(null)}
          selectedCustomer={selectedCustomer}
        />
      </div>

      {/* --- Modals --- */}
      <Modal isOpen={currentModal === 'discount'} onClose={closeModal} title="Apply Discount">
        <form className="modal-form">
          {selectedItem && (
            <div className="discount-item-info">
              <p>{selectedItem.description}</p>
              <span>Price : ${(selectedItem?.price || 0).toFixed(2)}</span>
            </div>
          )}
          <div className="discount-presets">{[5,10,15,20,25,50].map(val => <button type="button" key={val} className="discount-preset-btn">{val}%</button>)}</div>
          <div className="form-group"><label>Discount Amount</label><div className="input-with-symbol"><span>$</span><input type="text" className="discount-amount-input" defaultValue="0.00"/></div></div>
          <div className="modal-footer"><button type="button" className="btn-modal-cancel" onClick={closeModal}>Cancel</button><button type="submit" className="btn-modal-save">Apply Discount</button></div>
        </form>
      </Modal>
      <Modal isOpen={currentModal === 'numpad'} onClose={closeModal} modalType="numpad"><NumpadModal title={'Input'} onClose={closeModal} onSubmit={(val) => { console.log(val); closeModal(); }} /></Modal>
      {currentModal === 'activeTill' && (<ActiveTillModal onClose={closeModal} />)}
      <SearchCustomerModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onCustomerSelect={handleCustomerSelectedFromSearch}
        onGoToAddCustomer={() => {
            setIsSearchModalOpen(false); 
            setIsCustomerModalOpen(true); 
        }}
      />
      
      {/* --- Receipt Modal --- */}
      {currentModal === 'receiptView' && selectedItem && config && (
        <ReceiptView
          transactionData={selectedItem}
          storeConfig={config}
          onClose={closeModal}
        />
      )}

      {/* --- Customer Modal --- */}
      <AddCustomerModal 
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        onCustomerAdded={handleCustomerAdded}
      />
    </>
  );
}

export default Checkout;
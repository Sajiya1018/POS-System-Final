import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faShoppingCart, faTicket, faTicketSimple, faBottleWater, faHandHoldingDollar, 
  faDollarSign, faFileInvoiceDollar, faCartArrowDown, faTrash
} from '@fortawesome/free-solid-svg-icons';

import Modal from '../components/Modal';
import NumpadModal from '../components/NumpadModal';

// --- Sidebar ---
function CheckoutSidebar({ totalItems, subtotal, tax, onQuickActionClick, onCheckout }) {
  const total = subtotal + tax;
  return (
    <aside className="pos-sidebar">
      <div className="quick-actions-grid">
        <button className="quick-action-btn" onClick={() => onQuickActionClick('Buy Lottery', false)}><FontAwesomeIcon icon={faTicket} /> Buy Lottery</button>
        <button className="quick-action-btn" onClick={() => onQuickActionClick('Enter Lottery Payout Amount', false)}><FontAwesomeIcon icon={faTicketSimple} /> Lottery Payout</button>
        <button className="quick-action-btn" onClick={() => onQuickActionClick('Bottle / Can', false)}><FontAwesomeIcon icon={faBottleWater} /> Bottle / Can</button>
        <button className="quick-action-btn" onClick={() => onQuickActionClick('Enter Other Payout Amount', false)}><FontAwesomeIcon icon={faHandHoldingDollar} /> Other Payout</button>
        <button className="quick-action-btn" onClick={() => onQuickActionClick('Enter Miscellaneous (Taxable) Amount', true)}><FontAwesomeIcon icon={faDollarSign} /> Misc. Tax</button>
        <button className="quick-action-btn" onClick={() => onQuickActionClick('Enter Miscellaneous (Non-Taxable) Amount', false)}><FontAwesomeIcon icon={faFileInvoiceDollar} /> Misc. Non-Tax</button>
      </div>
      <div className="order-summary">
        <div className="summary-row"><span>Total Items :</span><span>{totalItems}</span></div>
        <div className="summary-row"><span>Subtotal :</span><span>${subtotal.toFixed(2)}</span></div>
        <div className="summary-row"><span>Tax (6%) :</span><span>${tax.toFixed(2)}</span></div>
        <hr className="summary-divider" />
        <div className="summary-row total-row"><span>Total :</span><span>${total.toFixed(2)}</span></div>
        <button className="btn-checkout-total" onClick={onCheckout}><FontAwesomeIcon icon={faShoppingCart} /> Checkout</button>
      </div>
    </aside>
  );
}

// --- Cart Item Row ---
function CartItemRow({ item, index, onDiscountClick, onQtyChange, onRemoveItem }) {
  const itemTax = item.taxAmount ? item.taxAmount * item.qty : 0;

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
      <td>${item.price.toFixed(2)}</td>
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
  // --- States ---
  const [cartItems, setCartItems] = useState([]);
  const [currentModal, setCurrentModal] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [numpadTitle, setNumpadTitle] = useState('');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchInputRef = useRef(null);

  // --- Environment Variable (The Fix) ---
  const API_URL = import.meta.env.VITE_APP_API_URL; // <-- VITE_APP_API_URL එක මෙතනින් ගන්නවා

  // --- 1. Fetch Products from Backend ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Fetch products using the environment variable
        const response = await fetch(`${API_URL}/api/products`); // <-- ใช้ API_URL here
        const data = await response.json();
        setProducts(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [API_URL]); // Dependency එකට API_URL එක දැම්මා

  // --- Handle Checkout (Save to Database) ---
  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const transactionData = {
      items: cartItems.map(item => ({ description: item.description, qty: item.qty, price: item.price, total: item.price * item.qty })),
      subtotal: subtotal, tax: tax, totalAmount: subtotal + tax, paymentMethod: 'Cash'
    };

    try {
      // Fetch POST request using the environment variable
      const response = await fetch(`${API_URL}/api/transactions`, { // <-- Use API_URL here
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transactionData),
      });

      if (response.ok) {
        alert("✅ Transaction Saved Successfully!");
        setCartItems([]);
      } else {
        alert("❌ Failed to save transaction.");
      }
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("❌ Error connecting to server.");
    }
  };

  // --- Other Logic (No changes needed) ---
  const handleScannerClick = () => { if (searchInputRef.current) searchInputRef.current.focus(); };
  const handleTillClick = () => { setCurrentModal('activeTill'); };
  const openNumpadModal = (title, isTaxable) => { setNumpadTitle(title); setCurrentModal('numpad'); };
  const openDiscountModal = (item) => { setSelectedItem(item); setCurrentModal('discount'); };
  const closeModal = () => { setCurrentModal(null); setSelectedItem(null); };
  const addTestItem = () => {
    if (products.length > 0) { const randomProduct = products[Math.floor(Math.random() * products.length)]; addToCart(randomProduct); }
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
      return [...prevItems, { ...product, qty: 1, taxAmount: taxAmt, taxable: isTaxable }];
    });
    setSearchTerm('');
    setShowSuggestions(false);
    if (searchInputRef.current) searchInputRef.current.focus();
  };

  const filteredProducts = products.filter(product => 
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) || product.upc.includes(searchTerm)
  );
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target)) { setShowSuggestions(false); }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Totals
  const isCartEmpty = cartItems.length === 0;
  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = cartItems.reduce((sum, item) => sum + (item.taxAmount * item.qty), 0);

  return (
    // --- Render JSX (No changes here) ---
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

          {/* Search Bar with Ref */}
          <div className="item-entry-bar">
            <input 
              ref={searchInputRef}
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
                    <div className="item-price"><strong>${product.price.toFixed(2)}</strong><span>Stock: {product.qty}</span></div>
                  </div>
                ))}
              </div>
            )}
            <button className="btn btn-add-item">Add Item</button>
            <button className="btn btn-clear-cart" onClick={handleClearCart}>Clear Cart</button>
          </div>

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
        <CheckoutSidebar totalItems={totalItems} subtotal={subtotal} tax={tax} onQuickActionClick={openNumpadModal} onCheckout={handleCheckout} />
      </div>

      {/* Modals (No change) */}
      <Modal isOpen={currentModal === 'discount'} onClose={closeModal} title="Apply Discount"><form className="modal-form">{selectedItem && (<div className="discount-item-info"><p>{selectedItem.description}</p><span>Price : ${selectedItem.price.toFixed(2)}</span></div>)}<div className="discount-presets">{[5,10,15,20,25,50].map(val => <button type="button" key={val} className="discount-preset-btn">{val}%</button>)}</div><div className="form-group"><label>Discount Amount</label><div className="input-with-symbol"><span>$</span><input type="text" className="discount-amount-input" defaultValue="0.00"/></div></div><div className="modal-footer"><button type="button" className="btn-modal-cancel" onClick={closeModal}>Cancel</button><button type="submit" className="btn-modal-save">Apply Discount</button></div></form></Modal>
      <Modal isOpen={currentModal === 'numpad'} onClose={closeModal} modalType="numpad"><NumpadModal title={numpadTitle} onClose={closeModal} onSubmit={(val) => { console.log(val); closeModal(); }} /></Modal>
      {currentModal === 'activeTill' && (<ActiveTillModal onClose={closeModal} />)}
    </>
  );
}

export default Checkout;
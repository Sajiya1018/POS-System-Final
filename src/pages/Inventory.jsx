import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

// Component import කළා
import ModifyItemModal from '../components/ModifyItemModal'; 

// --- Inventory Table Row (Reusable Component) ---
function InventoryRow({ item, onModifyClick }) {
    return (
        // මේ JSX එකේ Line break (Enter) තියෙන තැන් ඔක්කොම අයින් කරන්න
        <tr><td>{item.upc}</td><td>{item.description}</td><td>{item.category}</td><td>—</td><td>${item.cost.toFixed(2)}</td><td>${item.price.toFixed(2)}</td><td>{item.qty}</td><td><button className="btn-modify" onClick={() => onModifyClick(item)}>Modify</button></td></tr>
    );
}

// --- Inventory Page (Main Component) ---
function Inventory() {
    // Inventory Data States
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    
    // Modal States
    const [selectedItem, setSelectedItem] = useState(null);
    const isModalOpen = !!selectedItem; // selectedItem එකක් තියෙනවා නම් modal එක open

    // --- 1. Fetch Products from Backend ---
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products');
                const data = await response.json();
                setProducts(data);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching inventory:", error);
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // --- 2. Modal Handlers ---
    const openModifyModal = (item) => {
        setSelectedItem(item);
    };

    const closeModifyModal = () => {
        setSelectedItem(null);
    };

    // 3. Save Changes (මේක තමයි Backend එකට යවන function එක)
    const handleSaveModification = async (itemId, updatedData) => {
        
        try {
            // Backend API Call (PUT request)
            const response = await fetch(`http://localhost:5000/api/products/${itemId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedData),
            });

            if (!response.ok) {
                throw new Error('Failed to update product on server.');
            }
            
            const result = await response.json();
            
            // Frontend update (DB එකෙන් ආපු අලුත් data පාවිච්චි කරනවා)
            setProducts(prevProducts => prevProducts.map(product => 
                product._id === itemId ? { ...product, ...updatedData } : product
            ));
            
            alert(`✅ Item updated successfully!`);

        } catch (error) {
            console.error("Update Error:", error);
            alert("❌ Error: Could not save changes.");
        }
    };


    // --- Calculations (For the summary cards) ---
    const totalItems = products.length;
    const totalQuantity = products.reduce((sum, p) => sum + p.qty, 0);
    const totalCost = products.reduce((sum, p) => sum + (p.cost * p.qty), 0);
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.qty), 0);

    return (
        <>
            <div className="inventory-layout" style={{ marginTop: '20px' }}>
                <div className="inventory-header">
                    <div className="inventory-header-left">
                        <h1>Inventory</h1>
                        <div className="inventory-tabs">
                            <Link to="/inventory" className="tab-btn active">On Hand</Link>
                            <Link to="/inventory-adjustments" className="tab-btn">Adjustments</Link>
                        </div>
                    </div>
                    <div className="inventory-header-right">
                        <input type="text" placeholder="Scan UPC to Add / Search" />
                        <button className="btn-cancel">Cancel</button>
                    </div>
                </div>

                <div className="inventory-summary-cards">
                    <div className="summary-card">
                        <div className="card-content">
                            <span>Total Items</span>
                            <h3>{totalItems}</h3>
                        </div>
                        {/* icon */}
                    </div>
                    {/* ... other summary cards ... */}
                    <div className="summary-card">
                        <div className="card-content">
                            <span>Total Quantity</span>
                            <h3>{totalQuantity}</h3>
                        </div>
                    </div>
                    <div className="summary-card">
                        <div className="card-content">
                            <span>Total Cost</span>
                            <h3>${totalCost.toFixed(2)}</h3>
                        </div>
                    </div>
                    <div className="summary-card">
                        <div className="card-content">
                            <span>Total Value</span>
                            <h3>${totalValue.toFixed(2)}</h3>
                        </div>
                    </div>
                </div>

                <div className="inventory-table-container">
                    <table className="inventory-table">
                        <thead>
                            <tr>
                                <th>UPC <FontAwesomeIcon icon={faCaretDown} /></th>
                                <th>Description <FontAwesomeIcon icon={faCaretDown} /></th>
                                <th>Category <FontAwesomeIcon icon={faCaretDown} /></th>
                                <th>Volume</th>
                                <th>Cost <FontAwesomeIcon icon={faCaretDown} /></th>
                                <th>Price <FontAwesomeIcon icon={faCaretDown} /></th>
                                <th>Qty. <FontAwesomeIcon icon={faCaretDown} /></th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr><td colSpan="8" style={{ textAlign: 'center', padding: '20px' }}>Loading Inventory...</td></tr>
                            ) : (
                                products.map(item => (
                                    <InventoryRow 
                                        key={item._id} 
                                        item={item} 
                                        onModifyClick={openModifyModal} 
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- Modify Item Modal --- */}
            {isModalOpen && selectedItem && (
                <ModifyItemModal
                    item={selectedItem}
                    onClose={closeModifyModal}
                    onSave={handleSaveModification}
                />
            )}
        </>
    );
}

export default Inventory;
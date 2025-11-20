import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom'; // <Outlet> is the key!

function ReportsLayout() {
  const location = useLocation(); // Current URL එක ගන්න
  const currentPath = location.pathname;

  // Current path එකට ගැලපෙන්න 'active' class එක දාන්න
  const getNavLinkClass = (path) => {
    // /reports (sales)
    if (path === '/reports' && currentPath === '/reports') {
      return 'reports-nav-btn active';
    }
    // /reports/inventory
    if (path !== '/reports' && currentPath.startsWith(path)) {
      return 'reports-nav-btn active';
    }
    return 'reports-nav-btn';
  };

  return (
    // We reuse .inventory-layout for the white background container
    <div className="inventory-layout" style={{ marginTop: '20px' }}>
      {/* Main Reports Title (Shared) */}
      <h1 className="reports-main-title">Reports & Analytics</h1>

      {/* Main Reports Navigation Tabs (Shared) */}
      // ... inside ReportsLayout.jsx
<nav className="reports-nav">
  <Link to="/reports" className={getNavLinkClass('/reports')}>Sales</Link>
  <Link to="/reports/inventory" className={getNavLinkClass('/reports/inventory')}>Inventory</Link>
  <Link to="/reports/products" className={getNavLinkClass('/reports/products')}>Products</Link>
  {/* --- ADD THIS LINE --- */}
  <Link to="/reports/replenishment" className={getNavLinkClass('/reports/replenishment')}>Replenishment</Link>
  {/* --- END OF ADDED LINE --- */}
  <Link to="/reports/financial" className={getNavLinkClass('/reports/financial')}>Financial</Link>
  <Link to="/reports/vendors" className={getNavLinkClass('/reports/vendors')}>Vendors</Link>
  <Link to="/reports/compliance" className={getNavLinkClass('/reports/compliance')}>Compliance</Link>
</nav>
// ...

      {/* This Outlet will render the correct child page */}
      <Outlet />
      
    </div>
  );
}

export default ReportsLayout;
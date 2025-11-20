import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

function SettingsLayout() {
  const location = useLocation();
  const currentPath = location.pathname;

  // URL එකට ගැලපෙන්න 'active' class එක දාන function එක
  const getNavLinkClass = (path) => {
    // '/settings' සහ '/settings/' දෙකම 'Users' වලට match කරනවා
    if (path === '/settings' && (currentPath === '/settings' || currentPath === '/settings/')) {
      return 'reports-nav-btn active';
    }
    // අනිත් /settings/till-management වගේ ඒවට
    if (path !== '/settings' && currentPath.startsWith(path)) {
      return 'reports-nav-btn active';
    }
    return 'reports-nav-btn';
  };

  return (
    // We reuse .inventory-layout for the white background container
    <div className="inventory-layout" style={{ marginTop: '20px' }}>
      
      <h1 className="reports-main-title">Settings</h1>

      {/* Reusing .reports-nav class for the tabs */}
      <nav className="reports-nav">
        <Link to="/settings" className={getNavLinkClass('/settings')}>Users</Link>
        <Link to="/settings/store-info" className={getNavLinkClass('/settings/store-info')}>Store Info</Link>
        <Link to="/settings/receipts" className={getNavLinkClass('/settings/receipts')}>Receipts</Link>
        <Link to="/settings/till-management" className={getNavLinkClass('/settings/till-management')}>Till Management</Link>
        <Link to="/settings/system" className={getNavLinkClass('/settings/system')}>System</Link>
      </nav>

      <div className="report-content-area" style={{paddingTop: '25px'}}>
        {/* Settings pages (Users, Till, etc.) will render here */}
        <Outlet />
      </div>
    </div>
  );
}

export default SettingsLayout;
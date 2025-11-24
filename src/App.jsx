import React from 'react';
import { Routes, Route } from 'react-router-dom';

// --- Layouts ---
import DashboardLayout from './components/DashboardLayout'; 
import ProtectedRoute from './components/ProtectedRoute'; // <-- NEW IMPORT

// --- Auth Pages ---
import Login from './pages/Login';
import StoreSetup from './pages/StoreSetup';
import PinLogin from './pages/PinLogin';

// --- Dashboard Pages ---
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import Inventory from './pages/Inventory';
import InventoryAdjustments from './pages/InventoryAdjustments';
import Transactions from './pages/Transactions';
import TimeTracking from './pages/TimeTracking';
import ServiceRepair from './pages/ServiceRepair';

// --- Reports Pages ---
import ReportsLayout from './pages/ReportsLayout';
import Reports from './pages/Reports';
import ReportInventory from './pages/ReportInventory';
import ReportProducts from './pages/ReportProducts';
import ReportReplenishment from './pages/ReportReplenishment';
import ReportFinancial from './pages/ReportFinancial';
import ReportVendors from './pages/ReportVendors';
import ReportCompliance from './pages/ReportCompliance';

// --- Settings Pages ---
import SettingsLayout from './pages/SettingsLayout';
import SettingsUsers from './pages/SettingsUsers';
import SettingsTillManagement from './pages/SettingsTillManagement';
import SettingsStoreInfo from './pages/SettingsStoreInfo';
import SettingsReceipts from './pages/SettingsReceipts';
import SettingsSystem from './pages/SettingsSystem';

function App() {
  return (
    <Routes>
      {/* --- 1. Public Routes (Auth Zone) --- */}
      <Route path="/login" element={<Login />} />
      <Route path="/setup" element={<StoreSetup />} />
      <Route path="/pin-login" element={<PinLogin />} />

      {/* --- 2. Protected Routes (Dashboard Zone) --- */}
      <Route element={<ProtectedRoute />}>
        {/* DashboardLayout එක Protected Route එක ඇතුළෙ දානවා */}
        <Route path="/*" element={<DashboardLayout />}>
          
          <Route index element={<Home />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="inventory-adjustments" element={<InventoryAdjustments />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="timetracking" element={<TimeTracking />} />
          <Route path="service-repair" element={<ServiceRepair />} />

          {/* Reports Nested Routes */}
          <Route path="reports" element={<ReportsLayout />}>
            <Route index element={<Reports />} />
            <Route path="inventory" element={<ReportInventory />} />
            <Route path="products" element={<ReportProducts />} />
            <Route path="replenishment" element={<ReportReplenishment />} />
            <Route path="financial" element={<ReportFinancial />} />
            <Route path="vendors" element={<ReportVendors />} />
            <Route path="compliance" element={<ReportCompliance />} />
          </Route>

          {/* Settings Nested Routes */}
          <Route path="settings" element={<SettingsLayout />}>
            <Route index element={<SettingsUsers />} />
            <Route path="store-info" element={<SettingsStoreInfo />} />
            <Route path="receipts" element={<SettingsReceipts />} />
            <Route path="till-management" element={<SettingsTillManagement />} />
            <Route path="system" element={<SettingsSystem />} />
          </Route>

        </Route>
      </Route>
      
    </Routes>
  );
}

export default App;
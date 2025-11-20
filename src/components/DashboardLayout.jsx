import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header'; // අපේ Main Header එක

function DashboardLayout() {
  return (
    <div className="pos-container">
      <Header />
      
      {/* Home, Checkout, Settings වගේ pages ටික මෙතන render වෙනවා */}
      <Outlet /> 
    </div>
  );
}

export default DashboardLayout;
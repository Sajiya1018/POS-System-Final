import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faBoxesStacked, faMoneyBillTransfer, faChartSimple, faClock } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Components import කරගන්නවා
import UserBar from '../components/UserBar'; 
import Modal from '../components/Modal';

// Dashboard Card Component (No Change)
function DashboardCard({ icon, title, description, to }) {
  return (
    <Link to={to} className="grid-card">
      <FontAwesomeIcon icon={icon} className="card-icon" />
      <h3>{title}</h3>
      <p>{description}</p>
    </Link>
  );
}

// Home Page Component
function Home() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [currentModal, setCurrentModal] = useState(null); 

  const closeModal = () => {
    setCurrentModal(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // --- Button Actions ---
  const handlePunchIn = () => {
    alert("Successfully Punched In! ✅");
    closeModal();
  };

  const handlePunchOut = () => {
    alert("Successfully Punched Out! 🛑"); 
    closeModal();
  };

  const handleContinueShift = () => {
    closeModal();
  };

  return (
    <>
      {/* onLogoutClick අයින් කළා. UserBar එකේම handleLogout function එක දැන් වැඩ කරනවා */}
      <UserBar 
        onPunchOutClick={() => setCurrentModal('punchout')}
      />

      <main className="dashboard-grid">
        {/* ... Dashboard Cards ... */}
        <DashboardCard to="/checkout" icon={faShoppingCart} title="Checkout" description="Point of Sale & Register" />
        <DashboardCard to="/inventory" icon={faBoxesStacked} title="Inventory" description="Manage Stocks & Products" />
        <DashboardCard to="/transactions" icon={faMoneyBillTransfer} title="Transactions" description="View Sales History" />
        <DashboardCard to="/reports" icon={faChartSimple} title="Reports" description="Analytics & Insights" />
        <DashboardCard to="/timetracking" icon={faClock} title="Time Tracking" description="Employee Hours & Shifts" />
      </main>

      {/* --- Modals Section (No Change) --- */}

      {/* 1. "Confirm Logout" Modal - Logout button එකට handleLogout function එක දුන්නා */}
      <Modal 
        isOpen={currentModal === 'logout'} 
        onClose={closeModal} 
        modalType="confirm"
      >
        <div className="modal-content-confirm">
          <h3 className="modal-small-title">Confirm Logout?</h3>
          <p>Are you sure you want to logout?</p>
          <div className="modal-small-actions-center">
            <button className="btn btn-modal-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-modal-danger" onClick={() => { handleLogout(); }}>Logout</button> 
          </div>
        </div>
      </Modal>

      {/* 2. "Confirm Punch Out & Logout" Modal - Punch Out & Logout button එකට handlePunchOut & handleLogout functions දුන්නා */}
      <Modal 
        isOpen={currentModal === 'punchout'} 
        onClose={closeModal} 
        modalType="confirm"
      >
        <div className="modal-content-confirm">
          <h3 className="modal-small-title">Confirm Punch Out & Logout?</h3>
          <p>Are you sure you want to punch out before logging out?</p>
          <div className="modal-small-actions-center">
            <button className="btn btn-modal-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-modal-danger" onClick={() => { handlePunchOut(); handleLogout(); }}>
              Punch Out & Logout
            </button>
          </div>
        </div>
      </Modal>

      {/* 3. "Time Clock (Punch In)" Modal */}
      <Modal 
        isOpen={currentModal === 'punch-in'} 
        onClose={closeModal} 
        modalType="small"
      >
        {/* ... */}
        <div className="modal-small-actions-split">
            <button className="btn btn-modal-secondary" onClick={closeModal}>Skip for Now</button>
            <button className="btn btn-modal-primary" onClick={handlePunchIn}>Punch In for Shift</button>
        </div>
      </Modal>

      {/* 4. "Time Clock (Punch Out / Continue)" Modal */}
      <Modal 
        isOpen={currentModal === 'punch-out-continue'} 
        onClose={closeModal} 
        modalType="small"
      >
        {/* ... */}
        <div className="modal-small-actions-split">
            <button className="btn btn-modal-danger" onClick={handlePunchOut}>Punch Out</button>
            <button className="btn btn-modal-primary" onClick={handleContinueShift}>Continue Shift</button>
        </div>
      </Modal>

    </>
  );
}

export default Home;
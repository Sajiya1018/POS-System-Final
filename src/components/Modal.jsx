import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

/**
 * A reusable Modal component
 * @param {object} props
 * @param {boolean} props.isOpen - Whether the modal is open or not
 * @param {function} props.onClose - Function to call when modal should close
 * @param {string} props.title - Optional title for the modal header
 * @param {'confirm' | 'small' | 'default'} props.modalType - To control styling
 * @param {React.ReactNode} props.children - The content to display inside the modal
 */
function Modal({ isOpen, onClose, title, modalType = 'default', children }) {
  if (!isOpen) {
    return null; // Modal එක close නම්, මුකුත් පෙන්නන්න එපා
  }

  // Modal එකේ style එක select කරනවා
  let contentClassName = 'modal-content';
  if (modalType === 'confirm') {
    contentClassName = 'modal-content-confirm';
  } else if (modalType === 'small') {
    contentClassName = 'modal-content-small';
  }else if (modalType === 'numpad') {
    contentClassName = 'modal-numpad'; // <-- ADD THIS
  }
  // (අනිත් modal type ටික පස්සෙ දාමු)

  return (
    // 'display: flex' දාලා modal එක පෙන්නනවා
    <div className="modal-overlay" style={{ display: 'flex' }}>
      <div className={contentClassName}>
        
        {/* Title එකක් දුන්නොත් විතරක් Header එක පෙන්නනවා */}
        {title && (
          <div className="modal-header">
            <h2>{title}</h2>
            <button className="btn-close-modal" onClick={onClose}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>
        )}

        {/* Modal එකේ ඇතුළෙ content එක මෙතන පෙන්නනවා */}
        {children}
      </div>
    </div>
  );
}

export default Modal;
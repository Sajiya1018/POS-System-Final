import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDeleteLeft } from '@fortawesome/free-solid-svg-icons';

// Numpad Modal Component
function NumpadModal({ title, onClose, onSubmit }) {
  
  // 1. "State" එක හදනවා.
  // අපි value එක "cents" (සත) වලින් string එකක් විදිහට තියාගමු.
  // '123' කියන්නේ $1.23
  // '50' කියන්නේ $0.50
  // '0' කියන්නේ $0.00
  const [value, setValue] = useState('0');

  // 2. Value එක $0.00 විදිහට format කරන function එක
  const formatDisplay = (cents) => {
    const paddedValue = cents.padStart(3, '0'); // '5' -> '005', '50' -> '050', '123' -> '123'
    const dollars = paddedValue.slice(0, -2);
    const centsPart = paddedValue.slice(-2);
    return `$${dollars}.${centsPart}`;
  };

  // 3. Numpad button click handler
  const handleNumpadClick = (key) => {
    if (key === 'C') {
      // Clear
      setValue('0');
    } else if (key === 'BS') {
      // Backspace
      if (value.length === 1) {
        setValue('0');
      } else {
        setValue(value.slice(0, -1)); // අන්තිම අකුර කපනවා
      }
    } else {
      // Number button (0-9)
      if (value === '0') {
        setValue(key); // '0' එක replace කරනවා
      } else {
        // Limit එකක් දාමු (උදා: $99,999.99)
        if (value.length < 7) {
          setValue(value + key); // අගට add කරනවා
        }
      }
    }
  };

  // 4. Quick cash button handler
  const handleQuickCashClick = (centsAmount) => {
    setValue(centsAmount);
  };

  return (
    <div className="modal-numpad">
      <div className="modal-header" style={{ backgroundColor: '#fff' }}>
        <h2>{title}</h2>
      </div>
      
      <div className="numpad-body">
        {/* Format කරපු value එක මෙතන පෙන්නනවා */}
        <div className="numpad-display">{formatDisplay(value)}</div>
        
        <div className="numpad-quick-cash">
          {/* Quick cash buttons වලින් value එක set කරනවා (500 = $5.00) */}
          <button className="numpad-btn quick" onClick={() => handleQuickCashClick('500')}>$5</button>
          <button className="numpad-btn quick" onClick={() => handleQuickCashClick('1000')}>$10</button>
          <button className="numpad-btn quick" onClick={() => handleQuickCashClick('2000')}>$20</button>
          <button className="numpad-btn quick" onClick={() => handleQuickCashClick('5000')}>$50</button>
          <button className="numpad-btn quick" onClick={() => handleQuickCashClick('10000')}>$100</button>
        </div>

        <div className="numpad-grid">
          {/* Numpad buttons වලින් 'handleNumpadClick' function එක call කරනවා */}
          <button className="numpad-btn" onClick={() => handleNumpadClick('7')}>7</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('8')}>8</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('9')}>9</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('4')}>4</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('5')}>5</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('6')}>6</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('1')}>1</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('2')}>2</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('3')}>3</button>
          <button className="numpad-btn clear" onClick={() => handleNumpadClick('C')}>C</button>
          <button className="numpad-btn" onClick={() => handleNumpadClick('0')}>0</button>
          <button className="numpad-btn backspace" onClick={() => handleNumpadClick('BS')}>
            <FontAwesomeIcon icon={faDeleteLeft} />
          </button>
        </div>
      </div>
      
      <div className="modal-footer" style={{ backgroundColor: '#fff' }}>
        <button type="button" className="btn-modal-cancel" style={{ flex: 1 }} onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn-modal-save" style={{ flex: 1 }} onClick={() => onSubmit(value)}>
          Complete Payout
        </button>
      </div>
    </div>
  );
}

export default NumpadModal;
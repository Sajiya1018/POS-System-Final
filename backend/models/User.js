const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true // එකම username එක දෙන්නෙක්ට තියෙන්න බෑ
  },
  fullName: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true,
    enum: ['admin', 'cashier', 'manager'], // මේ තුනෙන් එකක් විතරයි වෙන්න පුළුවන්
    default: 'cashier'
  },
  pin: {
    type: String,
    required: true, // PIN එක අනිවාර්යයි (Log වෙන්න ඕනෙ නිසා)
    length: 4
  },
  // --- ADD THIS NEW FIELD ---
  lastLogin: {
    type: Date,
    default: null // මුලින්ම last login වෙලාවක් නෑ
  },
  password: {
    type: String,
    // Admin කෙනෙක්ට විතරක් password එකක් අනිවාර්ය කරමු
    required: function() { return this.role === 'admin'; }
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active'
  }
}, {
  timestamps: true // Account එක හදපු වෙලාව auto record වෙනවා
});

module.exports = mongoose.model('User', userSchema);
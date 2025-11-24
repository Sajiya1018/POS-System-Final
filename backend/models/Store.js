const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
  storeName: {
    type: String,
    default: 'DEERINGS MARKET'
  },
  phoneNumber: String,
  taxRate: {
    type: Number,
    default: 6.00 // Default Tax 6%
  },
  addressLine1: String,
  city: String,
  state: String,
  zipcode: String,
  receiptHeader: {
    type: String,
    default: 'Welcome! Please visit again.'
  },
  receiptFooter: {
    type: String,
    default: 'Thank you for your purchase!'
  }
});

module.exports = mongoose.model('Store', storeSchema);
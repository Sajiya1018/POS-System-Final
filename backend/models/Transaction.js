const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  items: [
    {
      description: String,
      qty: Number,
      price: Number,
      total: Number
    }
  ],
  subtotal: Number,
  tax: Number,
  totalAmount: Number,
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
  },
  paymentMethod: {
    type: String,
    default: 'Cash'
  },
  date: {
    type: Date,
    default: Date.now // Save කරන වෙලාව auto වැටෙනවා
  }
});

module.exports = mongoose.model('Transaction', transactionSchema);
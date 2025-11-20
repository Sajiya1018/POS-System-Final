const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true // නම අනිවාර්යයි
  },
  category: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  cost: {
    type: Number,
    required: true
  },
  qty: {
    type: Number,
    default: 0 // මුලින්ම stock එක 0යි
  },
  upc: {
    type: String,
    unique: true // එකම Barcode එක දෙපාරක් එන්න බෑ
  }
}, {
  timestamps: true // මේකෙන් මැවෙන වෙලාව auto record වෙනවා
});

module.exports = mongoose.model('Product', productSchema);
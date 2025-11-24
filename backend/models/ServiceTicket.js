const mongoose = require('mongoose');

const serviceTicketSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  deviceModel: {
    type: String,
    required: true
  },
  imei: {
    type: String,
    required: true
  },
  faultDescription: {
    type: String,
    required: true
  },
  serviceCost: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed', 'Canceled'],
    default: 'Pending'
  },
  notes: String,
  dateReceived: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ServiceTicket', serviceTicketSchema);
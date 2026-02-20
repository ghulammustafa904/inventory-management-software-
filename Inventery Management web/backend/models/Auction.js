const mongoose = require('mongoose');

const auctionSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  minimumBidPrice: { type: Number, required: true },
  currentBidPrice: { type: Number, default: 0 },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ['Active', 'Sold', 'Expired', 'Cancelled'], default: 'Active' },
  soldTo: String,
  soldPrice: Number,
  soldDate: Date,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Auction', auctionSchema);

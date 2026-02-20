const mongoose = require('mongoose');

const stockOutSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  customerName: { type: String, required: true },
  customerPhone: String,
  customerEmail: String,
  invoiceNumber: { type: String, required: true, unique: true },
  quantity: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  profit: { type: Number, default: 0 },
  notes: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('StockOut', stockOutSchema);

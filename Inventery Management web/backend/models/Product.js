const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  quantity: { type: Number, default: 0 },
  openingStock: { type: Number, default: 0 },
  openingStockDate: Date,
  costPrice: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  lowStockThreshold: { type: Number, default: 10 },
  status: { 
    type: String, 
    enum: ['Active', 'Low', 'Dead', 'Auction', 'Out of Stock'], 
    default: 'Active' 
  },
  lastSoldDate: Date,
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

productSchema.pre('save', function(next) {
  if (this.quantity <= 0) this.status = 'Out of Stock';
  else if (this.quantity <= this.lowStockThreshold) this.status = 'Low';
  else if (this.status !== 'Auction' && this.status !== 'Dead') this.status = 'Active';
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);

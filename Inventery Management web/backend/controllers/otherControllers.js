const Category = require('../models/Category');
const Supplier = require('../models/Supplier');
const Auction = require('../models/Auction');
const Notification = require('../models/Notification');
const Product = require('../models/Product');
const { Parser } = require('json2csv');

// Category Controllers
exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.exportCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    const parser = new Parser({ fields: ['name', 'description', 'isActive', 'createdAt'] });
    const csv = parser.parse(categories);
    res.header('Content-Type', 'text/csv');
    res.attachment(`categories-${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Supplier Controllers
exports.createSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.create(req.body);
    res.status(201).json({ success: true, data: supplier });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ createdAt: -1 });
    res.json({ success: true, data: suppliers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.exportSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    const parser = new Parser({ fields: ['name', 'email', 'phone', 'company', 'address'] });
    const csv = parser.parse(suppliers);
    res.header('Content-Type', 'text/csv');
    res.attachment(`suppliers-${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Auction Controllers
exports.createAuction = async (req, res) => {
  try {
    const auction = await Auction.create({ ...req.body, createdBy: req.user._id });
    await Product.findByIdAndUpdate(req.body.product, { status: 'Auction' });
    res.status(201).json({ success: true, data: auction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAuctions = async (req, res) => {
  try {
    const auctions = await Auction.find().populate('product', 'name sku').sort({ createdAt: -1 });
    res.json({ success: true, data: auctions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateAuction = async (req, res) => {
  try {
    const auction = await Auction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (req.body.status === 'Sold') {
      await Product.findByIdAndUpdate(auction.product, { status: 'Active', quantity: 0 });
    }
    res.json({ success: true, data: auction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.exportAuctions = async (req, res) => {
  try {
    const auctions = await Auction.find().populate('product', 'name sku');
    const parser = new Parser({ fields: ['product.sku', 'product.name', 'minimumBidPrice', 'currentBidPrice', 'status', 'startDate', 'endDate'] });
    const csv = parser.parse(auctions);
    res.header('Content-Type', 'text/csv');
    res.attachment(`auctions-${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Notification Controllers
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().populate('product', 'name sku').sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ success: true, message: 'Notification marked as read' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.exportNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().populate('product', 'name sku');
    const parser = new Parser({ fields: ['type', 'title', 'message', 'product.name', 'isRead', 'createdAt'] });
    const csv = parser.parse(notifications);
    res.header('Content-Type', 'text/csv');
    res.attachment(`notifications-${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

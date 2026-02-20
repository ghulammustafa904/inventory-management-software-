const StockIn = require('../models/StockIn');
const StockOut = require('../models/StockOut');
const Product = require('../models/Product');
const { Parser } = require('json2csv');

exports.createStockIn = async (req, res) => {
  try {
    const { product, quantity, purchasePrice } = req.body;
    const totalAmount = quantity * purchasePrice;

    const stockIn = await StockIn.create({
      ...req.body,
      totalAmount,
      createdBy: req.user._id
    });

    await Product.findByIdAndUpdate(product, {
      $inc: { quantity: quantity },
      costPrice: purchasePrice
    });

    res.status(201).json({ success: true, data: stockIn });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStockIns = async (req, res) => {
  try {
    const { startDate, endDate, page = 1, limit = 10 } = req.query;
    const query = {};

    if (startDate && endDate) {
      query.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const stockIns = await StockIn.find(query)
      .populate('product', 'name sku')
      .populate('supplier', 'name')
      .populate('createdBy', 'fullName')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await StockIn.countDocuments(query);

    res.json({
      success: true,
      data: stockIns,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.exportStockIns = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = {};
    if (startDate && endDate) {
      query.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const stockIns = await StockIn.find(query)
      .populate('product', 'name sku')
      .populate('supplier', 'name');

    const fields = ['invoiceNumber', 'product.sku', 'product.name', 'supplier.name', 'quantity', 'purchasePrice', 'totalAmount', 'createdAt'];
    const parser = new Parser({ fields });
    const csv = parser.parse(stockIns);

    res.header('Content-Type', 'text/csv');
    res.attachment(`stock-in-${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createStockOut = async (req, res) => {
  try {
    const { product, quantity, sellingPrice } = req.body;
    
    const productDoc = await Product.findById(product);
    if (!productDoc || productDoc.quantity < quantity) {
      return res.status(400).json({ success: false, message: 'Insufficient stock' });
    }

    const totalAmount = quantity * sellingPrice;
    const profit = (sellingPrice - productDoc.costPrice) * quantity;

    const stockOut = await StockOut.create({
      ...req.body,
      totalAmount,
      profit,
      createdBy: req.user._id
    });

    await Product.findByIdAndUpdate(product, {
      $inc: { quantity: -quantity },
      lastSoldDate: Date.now()
    });

    res.status(201).json({ success: true, data: stockOut });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getStockOuts = async (req, res) => {
  try {
    const { startDate, endDate, page = 1, limit = 10 } = req.query;
    const query = {};

    if (startDate && endDate) {
      query.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const stockOuts = await StockOut.find(query)
      .populate('product', 'name sku')
      .populate('createdBy', 'fullName')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await StockOut.countDocuments(query);

    res.json({
      success: true,
      data: stockOuts,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.exportStockOuts = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = {};
    if (startDate && endDate) {
      query.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const stockOuts = await StockOut.find(query).populate('product', 'name sku');

    const fields = ['invoiceNumber', 'product.sku', 'product.name', 'customerName', 'quantity', 'sellingPrice', 'totalAmount', 'profit', 'createdAt'];
    const parser = new Parser({ fields });
    const csv = parser.parse(stockOuts);

    res.header('Content-Type', 'text/csv');
    res.attachment(`stock-out-${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

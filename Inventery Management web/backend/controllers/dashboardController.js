const Product = require('../models/Product');
const StockIn = require('../models/StockIn');
const StockOut = require('../models/StockOut');
const Auction = require('../models/Auction');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const lowStockProducts = await Product.countDocuments({ status: 'Low' });
    const deadStockProducts = await Product.countDocuments({ status: 'Dead' });
    const auctionProducts = await Auction.countDocuments({ status: 'Active' });

    const products = await Product.find();
    const openingStockValue = products.reduce((sum, p) => sum + (p.openingStock * p.costPrice), 0);
    const currentStockValue = products.reduce((sum, p) => sum + (p.quantity * p.costPrice), 0);

    const stockIns = await StockIn.find();
    const stockOuts = await StockOut.find();
    const totalStockIn = stockIns.reduce((sum, s) => sum + s.totalAmount, 0);
    const totalStockOut = stockOuts.reduce((sum, s) => sum + s.totalAmount, 0);
    const totalProfit = stockOuts.reduce((sum, s) => sum + s.profit, 0);

    const recentTransactions = await StockOut.find()
      .populate('product', 'name sku')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        totalProducts,
        lowStockProducts,
        deadStockProducts,
        auctionProducts,
        openingStockValue,
        currentStockValue,
        totalStockIn,
        totalStockOut,
        totalProfit,
        recentTransactions
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getChartData = async (req, res) => {
  try {
    const { type, period = '7' } = req.query;
    const days = parseInt(period);
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    if (type === 'sales') {
      const sales = await StockOut.aggregate([
        { $match: { createdAt: { $gte: startDate } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            total: { $sum: '$totalAmount' },
            profit: { $sum: '$profit' }
          }
        },
        { $sort: { _id: 1 } }
      ]);
      return res.json({ success: true, data: sales });
    }

    if (type === 'category') {
      const categoryData = await Product.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 }, value: { $sum: { $multiply: ['$quantity', '$costPrice'] } } } },
        { $lookup: { from: 'categories', localField: '_id', foreignField: '_id', as: 'category' } },
        { $unwind: '$category' }
      ]);
      return res.json({ success: true, data: categoryData });
    }

    res.json({ success: true, data: [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

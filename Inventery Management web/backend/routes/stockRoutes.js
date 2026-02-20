const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createStockIn,
  getStockIns,
  exportStockIns,
  createStockOut,
  getStockOuts,
  exportStockOuts
} = require('../controllers/stockController');

router.use(protect);

router.post('/in', authorize('Admin', 'Manager'), createStockIn);
router.get('/in', getStockIns);
router.get('/in/export', exportStockIns);

router.post('/out', createStockOut);
router.get('/out', getStockOuts);
router.get('/out/export', exportStockOuts);

module.exports = router;

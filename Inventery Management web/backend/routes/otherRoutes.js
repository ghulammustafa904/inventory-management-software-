const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createCategory,
  getCategories,
  exportCategories,
  createSupplier,
  getSuppliers,
  exportSuppliers,
  createAuction,
  getAuctions,
  updateAuction,
  exportAuctions,
  getNotifications,
  markAsRead,
  exportNotifications
} = require('../controllers/otherControllers');

router.use(protect);

// Category routes
router.post('/categories', authorize('Admin', 'Manager'), createCategory);
router.get('/categories', getCategories);
router.get('/categories/export', exportCategories);

// Supplier routes
router.post('/suppliers', authorize('Admin', 'Manager'), createSupplier);
router.get('/suppliers', getSuppliers);
router.get('/suppliers/export', exportSuppliers);

// Auction routes
router.post('/auctions', authorize('Admin', 'Manager'), createAuction);
router.get('/auctions', getAuctions);
router.put('/auctions/:id', authorize('Admin', 'Manager'), updateAuction);
router.get('/auctions/export', exportAuctions);

// Notification routes
router.get('/notifications', getNotifications);
router.put('/notifications/:id/read', markAsRead);
router.get('/notifications/export', exportNotifications);

module.exports = router;

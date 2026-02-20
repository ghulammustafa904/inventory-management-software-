const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  exportProducts,
  getDeadStock
} = require('../controllers/productController');

router.use(protect);

router.route('/')
  .get(getProducts)
  .post(authorize('Admin', 'Manager'), createProduct);

router.get('/export', exportProducts);
router.get('/dead-stock', getDeadStock);

router.route('/:id')
  .get(getProduct)
  .put(authorize('Admin', 'Manager'), updateProduct)
  .delete(authorize('Admin'), deleteProduct);

module.exports = router;

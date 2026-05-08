const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct } = require('../controllers/productController');
const { protect } = require('../middlewares/authMiddleware');

router.route('/').get(getProducts).post(protect, createProduct); // Added createProduct for admin use/testing
router.route('/:id').get(getProductById);

module.exports = router;
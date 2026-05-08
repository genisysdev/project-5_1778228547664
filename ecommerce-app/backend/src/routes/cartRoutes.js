const express = require('express');
const router = express.Router();
const { getCart, addItemToCart, updateCartItemQuantity, removeItemFromCart } = require('../controllers/cartController');
const { protect } = require('../middlewares/authMiddleware');

router.route('/').get(protect, getCart).post(protect, addItemToCart);
router.route('/:id').put(protect, updateCartItemQuantity).delete(protect, removeItemFromCart);

module.exports = router;
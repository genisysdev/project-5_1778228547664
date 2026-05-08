const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to get or create a cart for a user
const getUserCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate('items.product', 'name price image');
  if (!cart) {
    cart = new Cart({ user: userId, items: [] });
    await cart.save();
  }
  return cart;
};

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    const cart = await getUserCart(req.user.id);
    res.json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add item to cart or update quantity
// @route   POST /api/cart
// @access  Private
const addItemToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const cart = await getUserCart(req.user.id);

    const itemIndex = cart.items.findIndex(item => item.product._id.toString() === productId);

    if (itemIndex > -1) {
      // Product exists in cart, update quantity
      cart.items[itemIndex].quantity += quantity;
    } else {
      // Product does not exist in cart, add new item
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();
    // Repopulate to return full product details in cart
    await cart.populate('items.product', 'name price image');
    res.status(200).json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update item quantity in cart
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItemQuantity = async (req, res) => {
  const { quantity } = req.body;
  const { id: productId } = req.params; // id of the product in the cart item

  try {
    const cart = await getUserCart(req.user.id);

    const itemIndex = cart.items.findIndex(item => item.product._id.toString() === productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity = quantity;
      if (cart.items[itemIndex].quantity <= 0) {
        cart.items.splice(itemIndex, 1); // Remove if quantity is 0 or less
      }
      await cart.save();
      await cart.populate('items.product', 'name price image');
      res.json(cart);
    } else {
      res.status(404).json({ message: 'Item not found in cart' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeItemFromCart = async (req, res) => {
  const { id: productId } = req.params; // id of the product in the cart item

  try {
    const cart = await getUserCart(req.user.id);

    cart.items = cart.items.filter(item => item.product._id.toString() !== productId);

    await cart.save();
    await cart.populate('items.product', 'name price image');
    res.json(cart);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getCart,
  addItemToCart,
  updateCartItemQuantity,
  removeItemFromCart,
};
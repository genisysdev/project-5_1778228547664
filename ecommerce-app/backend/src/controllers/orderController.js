const Order = require('../models/Order');
const Cart = require('../models/Cart');
const emailService = require('../utils/emailService');

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  const { shippingAddress, paymentResult } = req.body;

  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product', 'name price');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const orderItems = cart.items.map(item => ({
      product: item.product._id,
      name: item.product.name,
      qty: item.quantity,
      image: item.product.image, // Assuming product image is available
      price: item.product.price,
    }));

    const totalPrice = orderItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    const order = new Order({
      user: req.user.id,
      orderItems,
      shippingAddress,
      paymentResult: paymentResult || { status: 'Pending', id: 'mock_payment_id' }, // Placeholder
      totalPrice,
    });

    const createdOrder = await order.save();

    // Clear the cart after order creation
    cart.items = [];
    await cart.save();

    // Send confirmation email (placeholder)
    // await emailService.sendOrderConfirmation(req.user.email, createdOrder);

    res.status(201).json(createdOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('user', 'name email');
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (order && order.user._id.toString() === req.user.id.toString()) {
      res.json(order);
    } else if (order) {
      res.status(403).json({ message: 'Not authorized to view this order' });
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update order to paid (for payment gateway callback)
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = async (req, res) => {
  const { id } = req.params;
  const { paymentId, status, update_time, email_address } = req.body; // Example from PayPal/Stripe

  try {
    const order = await Order.findById(id);

    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: paymentId,
        status: status,
        update_time: update_time,
        email_address: email_address,
      };

      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderToPaid,
};
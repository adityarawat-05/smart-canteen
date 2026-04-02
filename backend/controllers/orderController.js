const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

/**
 * Create order
 */
exports.createOrder = (req, res) => {
  try {
    const { items } = req.body;
    const userId = req.user.id;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Items are required',
      });
    }

    // Calculate total amount
    let totalAmount = 0;
    items.forEach((item) => {
      const menuItem = MenuItem.getById(item.itemId);
      if (menuItem) {
        totalAmount += menuItem.price * item.quantity;
      }
    });

    const order = Order.create({
      userId,
      items,
      totalAmount,
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Get all orders (admin only)
 */
exports.getAllOrders = (req, res) => {
  try {
    const orders = Order.getAll();
    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Get user's orders
 */
exports.getUserOrders = (req, res) => {
  try {
    const userId = req.user.id;
    const orders = Order.getByUserId(userId);

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Get order by ID
 */
exports.getOrderById = (req, res) => {
  try {
    const { id } = req.params;
    const order = Order.getById(parseInt(id));

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if user owns this order or is admin
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Forbidden',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Update order status (admin only)
 */
exports.updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required',
      });
    }

    const order = Order.update(parseInt(id), { status });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Cancel order
 */
exports.cancelOrder = (req, res) => {
  try {
    const { id } = req.params;
    const order = Order.getById(parseInt(id));

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Check if user owns this order
    if (order.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden',
      });
    }

    const updatedOrder = Order.update(parseInt(id), { status: 'cancelled' });

    res.status(200).json({
      success: true,
      message: 'Order cancelled successfully',
      data: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Delete order (admin only)
 */
exports.deleteOrder = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = Order.delete(parseInt(id));

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

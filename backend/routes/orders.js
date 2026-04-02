const express = require('express');
const {
  createOrder,
  getAllOrders,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  deleteOrder,
} = require('../controllers/orderController');
const { authenticate, authorize } = require('../middlewares/auth');

const router = express.Router();

/**
 * POST /api/orders
 * Create new order
 */
router.post('/', authenticate, createOrder);

/**
 * GET /api/orders
 * Get all orders (admin) or user's orders
 */
router.get('/', authenticate, (req, res, next) => {
  if (req.user.role === 'admin') {
    getAllOrders(req, res);
  } else {
    getUserOrders(req, res);
  }
});

/**
 * GET /api/orders/:id
 * Get order by ID
 */
router.get('/:id', authenticate, getOrderById);

/**
 * PUT /api/orders/:id/status
 * Update order status (admin only)
 */
router.put('/:id/status', authenticate, authorize('admin'), updateOrderStatus);

/**
 * PUT /api/orders/:id/cancel
 * Cancel order
 */
router.put('/:id/cancel', authenticate, cancelOrder);

/**
 * DELETE /api/orders/:id
 * Delete order (admin only)
 */
router.delete('/:id', authenticate, authorize('admin'), deleteOrder);

module.exports = router;

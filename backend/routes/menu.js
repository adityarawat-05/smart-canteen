const express = require('express');
const {
  getAllItems,
  getItemById,
  getByCategory,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/menuController');
const { authenticate, authorize } = require('../middlewares/auth');

const router = express.Router();

/**
 * GET /api/menu
 * Get all menu items
 */
router.get('/', getAllItems);

/**
 * GET /api/menu/category/:category
 * Get menu items by category
 * Must come before /:id route to avoid matching conflicts
 */
router.get('/category/:category', getByCategory);

/**
 * GET /api/menu/:id
 * Get menu item by ID
 */
router.get('/:id', getItemById);

/**
 * POST /api/menu
 * Create menu item (admin only)
 */
router.post('/', authenticate, authorize('admin'), createItem);

/**
 * PUT /api/menu/:id
 * Update menu item (admin only)
 */
router.put('/:id', authenticate, authorize('admin'), updateItem);

/**
 * DELETE /api/menu/:id
 * Delete menu item (admin only)
 */
router.delete('/:id', authenticate, authorize('admin'), deleteItem);

module.exports = router;

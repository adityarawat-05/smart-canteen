const MenuItem = require('../models/MenuItem');

/**
 * Get all menu items
 */
exports.getAllItems = (req, res) => {
  try {
    const items = MenuItem.getAll();
    res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Get menu item by ID
 */
exports.getItemById = (req, res) => {
  try {
    const { id } = req.params;
    const item = MenuItem.getById(parseInt(id));

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found',
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Get menu items by category
 */
exports.getByCategory = (req, res) => {
  try {
    const { category } = req.params;
    const items = MenuItem.getByCategory(category);

    res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Create menu item (admin only)
 */
exports.createItem = (req, res) => {
  try {
    const { name, description, price, category, available, image } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: 'Name and price are required',
      });
    }

    const item = MenuItem.create({
      name,
      description,
      price,
      category,
      available,
      image,
    });

    res.status(201).json({
      success: true,
      message: 'Menu item created successfully',
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Update menu item (admin only)
 */
exports.updateItem = (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const item = MenuItem.update(parseInt(id), updates);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Menu item updated successfully',
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Delete menu item (admin only)
 */
exports.deleteItem = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = MenuItem.delete(parseInt(id));

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Menu item deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

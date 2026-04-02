const { readJSON, appendJSON, updateJSON, deleteJSON } = require('../config/db');
const { FILES } = require('../config/constants');

class MenuItem {
  /**
   * Create a new menu item
   */
  static create(itemData) {
    const items = readJSON(FILES.MENU_ITEMS);

    const id = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;

    const newItem = {
      id,
      name: itemData.name,
      description: itemData.description || '',
      price: parseFloat(itemData.price),
      category: itemData.category || 'General',
      available: itemData.available !== false,
      image: itemData.image || '',
      createdAt: new Date().toISOString(),
    };

    appendJSON(FILES.MENU_ITEMS, newItem);
    return newItem;
  }

  /**
   * Get all menu items
   */
  static getAll() {
    return readJSON(FILES.MENU_ITEMS);
  }

  /**
   * Get menu item by ID
   */
  static getById(id) {
    const items = readJSON(FILES.MENU_ITEMS);
    return items.find((item) => item.id === id) || null;
  }

  /**
   * Get menu items by category
   */
  static getByCategory(category) {
    const items = readJSON(FILES.MENU_ITEMS);
    return items.filter((item) => item.category === category);
  }

  /**
   * Update menu item
   */
  static update(id, updates) {
    return updateJSON(FILES.MENU_ITEMS, id, updates);
  }

  /**
   * Delete menu item
   */
  static delete(id) {
    return deleteJSON(FILES.MENU_ITEMS, id);
  }
}

module.exports = MenuItem;

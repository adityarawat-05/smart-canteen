const { readJSON, appendJSON, updateJSON, deleteJSON } = require('../config/db');
const { FILES, ORDER_STATUS } = require('../config/constants');

class Order {
  /**
   * Create a new order
   */
  static create(orderData) {
    const orders = readJSON(FILES.ORDERS);

    const id = orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1;

    const newOrder = {
      id,
      userId: orderData.userId,
      items: orderData.items, // Array of { itemId, quantity }
      totalAmount: orderData.totalAmount,
      status: ORDER_STATUS.PENDING,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    appendJSON(FILES.ORDERS, newOrder);
    return newOrder;
  }

  /**
   * Get all orders
   */
  static getAll() {
    return readJSON(FILES.ORDERS);
  }

  /**
   * Get order by ID
   */
  static getById(id) {
    const orders = readJSON(FILES.ORDERS);
    return orders.find((order) => order.id === id) || null;
  }

  /**
   * Get orders by user ID
   */
  static getByUserId(userId) {
    const orders = readJSON(FILES.ORDERS);
    return orders.filter((order) => order.userId === userId);
  }

  /**
   * Update order
   */
  static update(id, updates) {
    updates.updatedAt = new Date().toISOString();
    return updateJSON(FILES.ORDERS, id, updates);
  }

  /**
   * Delete order
   */
  static delete(id) {
    return deleteJSON(FILES.ORDERS, id);
  }

  /**
   * Get orders by status
   */
  static getByStatus(status) {
    const orders = readJSON(FILES.ORDERS);
    return orders.filter((order) => order.status === status);
  }
}

module.exports = Order;

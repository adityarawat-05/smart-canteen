module.exports = {
  // File names for JSON storage
  FILES: {
    USERS: 'users.json',
    MENU_ITEMS: 'menuItems.json',
    ORDERS: 'orders.json',
  },

  // User roles
  ROLES: {
    ADMIN: 'admin',
    USER: 'user',
  },

  // Order status
  ORDER_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    PREPARING: 'preparing',
    READY: 'ready',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
  },

  // Messages
  MESSAGES: {
    INVALID_CREDENTIALS: 'Invalid email or password',
    USER_NOT_FOUND: 'User not found',
    USER_ALREADY_EXISTS: 'User already exists',
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Forbidden',
    INVALID_TOKEN: 'Invalid or expired token',
  },
};

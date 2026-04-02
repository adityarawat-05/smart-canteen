const bcrypt = require('bcryptjs');
const { readJSON, appendJSON, updateJSON, deleteJSON } = require('../config/db');
const { FILES, ROLES } = require('../config/constants');

class User {
  /**
   * Create a new user
   */
  static async create(userData) {
    const users = readJSON(FILES.USERS);

    // Check if user already exists
    if (users.find((u) => u.email === userData.email)) {
      throw new Error('User already exists');
    }

    const id = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = {
      id,
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role || ROLES.USER,
      createdAt: new Date().toISOString(),
    };

    appendJSON(FILES.USERS, newUser);

    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  /**
   * Find user by email
   */
  static findByEmail(email) {
    const users = readJSON(FILES.USERS);
    const user = users.find((u) => u.email === email);
    return user || null;
  }

  /**
   * Find user by ID
   */
  static findById(id) {
    const users = readJSON(FILES.USERS);
    const user = users.find((u) => u.id === id);
    return user || null;
  }

  /**
   * Get all users
   */
  static getAll() {
    const users = readJSON(FILES.USERS);
    return users.map((user) => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }

  /**
   * Update user
   */
  static update(id, updates) {
    const user = updateJSON(FILES.USERS, id, updates);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  }

  /**
   * Delete user
   */
  static delete(id) {
    return deleteJSON(FILES.USERS, id);
  }

  /**
   * Verify password
   */
  static async verifyPassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  }
}

module.exports = User;

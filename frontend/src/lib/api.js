// API base URL - change this based on environment
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Token management
const getToken = () => localStorage.getItem('token');
const setToken = (token) => localStorage.setItem('token', token);
const removeToken = () => localStorage.removeItem('token');

// Auth header
const getAuthHeader = () => ({
  Authorization: `Bearer ${getToken()}`,
});

/**
 * Fetch wrapper with auth headers
 */
const fetchAPI = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...getAuthHeader(),
    ...options.headers,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const responseData = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        // Clear token if unauthorized
        removeToken();
        window.location.href = '/login';
      }
      throw new Error(responseData.message || 'API Error');
    }

    return responseData;
  } catch (error) {
    throw error;
  }
};

// ==================== AUTH API ====================

export const authAPI = {
  /**
   * Register new user
   */
  register: async (data) => {
    const response = await fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (response.data?.token) {
      setToken(response.data.token);
    }
    return response;
  },

  /**
   * Login user
   */
  login: async (data) => {
    const response = await fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (response.data?.token) {
      setToken(response.data.token);
    }
    return response;
  },

  /**
   * Get current user
   */
  getCurrentUser: async () => {
    const response = await fetchAPI('/auth/me', {
      method: 'GET',
    });
    return response;
  },

  /**
   * Logout
   */
  logout: () => {
    removeToken();
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    return !!getToken();
  },
};

// ==================== MENU API ====================

export const menuAPI = {
  /**
   * Get all menu items
   */
  getAllItems: async () => {
    const response = await fetchAPI('/menu', {
      method: 'GET',
    });
    return response;
  },

  /**
   * Get menu item by ID
   */
  getItemById: async (itemId) => {
    const response = await fetchAPI(`/menu/${itemId}`, {
      method: 'GET',
    });
    return response;
  },

  /**
   * Get items by category
   */
  getByCategory: async (category) => {
    const response = await fetchAPI(`/menu/category/${category}`, {
      method: 'GET',
    });
    return response;
  },

  /**
   * Create menu item (admin only)
   */
  createItem: async (data) => {
    const response = await fetchAPI('/menu', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response;
  },

  /**
   * Update menu item (admin only)
   */
  updateItem: async (itemId, data) => {
    const response = await fetchAPI(`/menu/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return response;
  },

  /**
   * Delete menu item (admin only)
   */
  deleteItem: async (itemId) => {
    const response = await fetchAPI(`/menu/${itemId}`, {
      method: 'DELETE',
    });
    return response;
  },
};

// ==================== ORDERS API ====================

export const ordersAPI = {
  /**
   * Create order
   */
  createOrder: async (data) => {
    const response = await fetchAPI('/orders', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response;
  },

  /**
   * Get user orders or all orders (admin)
   */
  getOrders: async () => {
    const response = await fetchAPI('/orders', {
      method: 'GET',
    });
    return response;
  },

  /**
   * Get order by ID
   */
  getOrderById: async (orderId) => {
    const response = await fetchAPI(`/orders/${orderId}`, {
      method: 'GET',
    });
    return response;
  },

  /**
   * Update order status (admin only)
   */
  updateOrderStatus: async (orderId, status) => {
    const response = await fetchAPI(`/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
    return response;
  },

  /**
   * Cancel order
   */
  cancelOrder: async (orderId) => {
    const response = await fetchAPI(`/orders/${orderId}/cancel`, {
      method: 'PUT',
    });
    return response;
  },

  /**
   * Delete order (admin only)
   */
  deleteOrder: async (orderId) => {
    const response = await fetchAPI(`/orders/${orderId}`, {
      method: 'DELETE',
    });
    return response;
  },
};

export default {
  authAPI,
  menuAPI,
  ordersAPI,
};

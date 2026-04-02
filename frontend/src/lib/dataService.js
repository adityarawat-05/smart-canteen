import menuJson from '../data/menu.json';
import usersJson from '../data/users.json';
import ordersJson from '../data/orders.json';

const MENU_KEY = 'menuItems';
const USERS_KEY = 'users';
const ORDERS_KEY = 'orders';
const CART_KEY = 'cart';

const safeParse = (value, fallback) => {
  if (!value) return fallback;
  try { return JSON.parse(value); } catch (err) { console.warn('DataService parse failed', err); return fallback; }
};

export const getMenuItems = () => {
  const persisted = localStorage.getItem(MENU_KEY);
  if (persisted) return safeParse(persisted, menuJson);
  localStorage.setItem(MENU_KEY, JSON.stringify(menuJson));
  return menuJson;
};

export const saveMenuItems = (items) => {
  localStorage.setItem(MENU_KEY, JSON.stringify(items));
};

export const addMenuItem = (category, item) => {
  const menu = getMenuItems();
  const next = {
    ...menu,
    [category]: [...(menu[category] || []), item],
  };
  saveMenuItems(next);
  return next;
};

export const deleteMenuItem = (category, itemId) => {
  const menu = getMenuItems();
  const next = {
    ...menu,
    [category]: (menu[category] || []).filter((item) => item.id !== itemId),
  };
  saveMenuItems(next);
  return next;
};

export const getUsers = () => {
  const persisted = localStorage.getItem(USERS_KEY);
  if (persisted) return safeParse(persisted, usersJson);
  localStorage.setItem(USERS_KEY, JSON.stringify(usersJson));
  return usersJson;
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getOrders = () => {
  const persisted = localStorage.getItem(ORDERS_KEY);
  if (persisted) return safeParse(persisted, ordersJson || []);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(ordersJson || []));
  return ordersJson || [];
};

export const saveOrders = (orders) => {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};

export const addOrder = (order) => {
  const orders = getOrders();
  const next = [...orders, order];
  saveOrders(next);
  return next;
};

export const getCart = (userId) => {
  if (!userId) return [];
  const persisted = localStorage.getItem(`${CART_KEY}_${userId}`);
  return safeParse(persisted, []);
};

export const saveCart = (userId, cart) => {
  if (!userId) return;
  localStorage.setItem(`${CART_KEY}_${userId}`, JSON.stringify(cart));
};

export const clearCart = (userId) => {
  if (!userId) return;
  localStorage.removeItem(`${CART_KEY}_${userId}`);
};

export const getUserOrders = (userId) => {
  const orders = getOrders();
  return userId ? orders.filter((o) => o.studentId === userId) : [];
};


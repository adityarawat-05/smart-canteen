import React, { createContext, useContext, useState } from 'react';
import { ordersAPI } from '../lib/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

const normalizePrice = (price) => {
  if (price === undefined || price === null) return 0;
  if (typeof price === 'number') return price;
  const parsed = Number(String(price).replace(/[₹,\s]/g, ''));
  return Number.isNaN(parsed) ? 0 : parsed;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const normalizedItem = { ...item, price: normalizePrice(item.price) };
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...normalizedItem, quantity: 1 }];
    });
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce(
      (total, item) => total + normalizePrice(item.price) * (item.quantity || 0),
      0
    );
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  };

  const checkout = async () => {
    if (cart.length === 0) {
      setError('Cart is empty');
      return { success: false, message: 'Cart is empty' };
    }

    setLoading(true);
    setError(null);

    try {
      const orderData = {
        items: cart.map((item) => ({
          itemId: item.id,
          quantity: item.quantity,
        })),
        totalAmount: getTotalPrice(),
      };

      const response = await ordersAPI.createOrder(orderData);

      if (response.success) {
        setCart([]);
        return { success: true, data: response.data };
      } else {
        setError(response.message);
        return { success: false, message: response.message };
      }
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const proceedToCheckout = (navigate) => {
    navigate('/checkout');
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQuantity,
        removeItem,
        getTotalPrice,
        getTotalItems,
        checkout,
        proceedToCheckout,
        clearCart,
        loading,
        error,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
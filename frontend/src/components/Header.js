import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';

const Header = ({ onMenuClick }) => {
  const [showCart, setShowCart] = useState(false);
  const navigate = useNavigate();
  const { cart, addToCart, decreaseQuantity, removeItem, getTotalPrice, getTotalItems, proceedToCheckout } = useCart();
  const { user, logout } = useAuth();

  return (
    <>
      <motion.header
        className="bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground p-4 shadow-lg backdrop-blur-sm border-b border-primary/20"
        initial={{ y: -50 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="md:hidden hover:bg-primary-foreground/20 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center group-hover:bg-primary-foreground/30 transition-colors duration-200">
                <span className="text-lg">🍽️</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-foreground to-primary-foreground/80 bg-clip-text text-transparent">
                Smart Canteen
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex space-x-6">
              <Link
                to="/"
                className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-all duration-200 group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="font-medium">Home</span>
              </Link>
              <Link
                to="/about"
                className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-all duration-200 group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">About</span>
              </Link>
              <Link
                to="/contact"
                className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-all duration-200 group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">Contact</span>
              </Link>
              <Link
                to="/marketplace"
                className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-all duration-200 group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16v4H4z M4 10h16v10H4z" />
                </svg>
                <span className="font-medium">Marketplace</span>
              </Link>
              <Link
                to="/orders"
                className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 transition-all duration-200 group"
              >
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16v4H4z M4 10h16v10H4z" />
                </svg>
                <span className="font-medium">Orders</span>
              </Link>
            </nav>

            <div className="hidden md:flex items-center space-x-3">
              {user ? (
                <>
                  <span className="text-sm font-medium">Welcome, {user.name}</span>
                  <Button variant="outline" size="sm" onClick={() => logout()}>
                    Logout
                  </Button>
                </>
              ) : (
                <Link to="/login" className="text-sm font-medium hover:text-primary-foreground">
                  Login
                </Link>
              )}
            </div>

            <motion.div
              className="relative cursor-pointer p-3 rounded-xl hover:bg-primary-foreground/20 transition-all duration-200 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCart(true)}
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13l-1.1 5M7 13h10m0 0v8a2 2 0 01-2 2H9a2 2 0 01-2-2v-8m10 0l-1.1 5" />
              </svg>
              {getTotalItems() > 0 && (
                <motion.span
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full px-2 py-1 text-xs font-bold min-w-[20px] text-center shadow-lg border-2 border-primary-foreground"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </motion.div>
          </div>
        </div>
      </motion.header>

      
      <AnimatePresence>
        {showCart && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCart(false)}
          >
            <motion.div
              className="bg-card p-6 rounded-lg max-w-lg w-full mx-4 max-h-[28rem] overflow-y-auto"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Your Cart</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowCart(false)}>×</Button>
              </div>
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center border-b pb-2">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">₹{item.price} each</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" onClick={() => decreaseQuantity(item.id)}>-</Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button size="sm" variant="outline" onClick={() => addToCart(item)}>+</Button>
                        <Button size="sm" variant="destructive" onClick={() => removeItem(item.id)}>Remove</Button>
                      </div>
                    </div>
                  ))}
                  <div className="font-bold text-lg pt-4 border-t">
                    Total: ₹{getTotalPrice()}
                  </div>
                  <Button className="w-full mt-4" onClick={() => { setShowCart(false); proceedToCheckout(navigate); }}>Proceed to Checkout</Button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
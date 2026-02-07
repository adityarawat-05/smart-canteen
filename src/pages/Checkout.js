import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  const { clearCart } = useCart();

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + parseInt(item.price.slice(1)) * item.quantity, 0);
  };

  const placeOrder = () => {
    // In a real app, this would send the order to a server
    alert('Order placed successfully! Thank you for using Smart Canteen.');
    localStorage.removeItem('cart');
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold mb-4">Checkout</h1>
        <p>Your cart is empty. Please add some items before checking out.</p>
        <Button onClick={() => navigate('/')} className="mt-4">Back to Menu</Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Checkout</CardTitle>
          <CardDescription>Review your order and complete your purchase</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
            <div className="space-y-2">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.name} x{item.quantity}</span>
                  <span>₹{parseInt(item.price.slice(1)) * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-2 mt-4 font-bold text-lg">
              Total: ₹{getTotalPrice()}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Delivery Details</h3>
            <p className="text-sm text-muted-foreground">
              Orders will be prepared and ready for pickup at the canteen counter.
              Estimated preparation time: 10-15 minutes.
            </p>
          </div>

          <div className="pt-4">
            <Button onClick={placeOrder} className="w-full">
              Place Order
            </Button>
            <Button variant="outline" onClick={() => navigate('/')} className="w-full mt-2">
              Back to Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Checkout;